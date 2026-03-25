# utils/gradcam.py

import tensorflow as tf
import numpy as np
import cv2


def generate_gradcam_heatmap(model, img_array, pred_index):
    """
    Fully stable Grad-CAM for Sequential model (Keras 3 safe).
    """

    # Make sure model has been called once
    _ = model.predict(img_array, verbose=0)

    # Find last Conv2D layer
    last_conv_layer = None
    for layer in reversed(model.layers):
        if isinstance(layer, tf.keras.layers.Conv2D):
            last_conv_layer = layer
            break

    if last_conv_layer is None:
        raise ValueError("No Conv2D layer found in model.")

    # Create sub-model from inputs to last conv layer
    conv_model = tf.keras.Model(
        inputs=model.layers[0].input,
        outputs=last_conv_layer.output
    )

    # Create classifier model from last conv layer to output
    classifier_input = tf.keras.Input(shape=last_conv_layer.output.shape[1:])
    x = classifier_input

    start_collecting = False
    for layer in model.layers:
        if layer == last_conv_layer:
            start_collecting = True
            continue
        if start_collecting:
            x = layer(x)

    classifier_model = tf.keras.Model(classifier_input, x)

    with tf.GradientTape() as tape:
        conv_outputs = conv_model(img_array)
        tape.watch(conv_outputs)
        predictions = classifier_model(conv_outputs)
        loss = predictions[:, pred_index]

    grads = tape.gradient(loss, conv_outputs)

    pooled_grads = tf.reduce_mean(grads, axis=(0, 1, 2))

    conv_outputs = conv_outputs[0]
    heatmap = conv_outputs @ pooled_grads[..., tf.newaxis]
    heatmap = tf.squeeze(heatmap)

    heatmap = tf.maximum(heatmap, 0)

    max_val = tf.reduce_max(heatmap)
    if max_val == 0:
        return np.zeros_like(heatmap.numpy())

    heatmap /= max_val

    return heatmap.numpy()


def overlay_heatmap(original_img, heatmap):
    """
    Overlay heatmap on original image
    """

    heatmap_resized = cv2.resize(
        heatmap,
        (original_img.shape[1], original_img.shape[0])
    )

    heatmap_8bit = np.uint8(255 * heatmap_resized)

    heatmap_color = cv2.applyColorMap(heatmap_8bit, cv2.COLORMAP_JET)
    heatmap_color = cv2.cvtColor(heatmap_color, cv2.COLOR_BGR2RGB)

    overlay = cv2.addWeighted(original_img, 0.6, heatmap_color, 0.4, 0)

    return overlay
