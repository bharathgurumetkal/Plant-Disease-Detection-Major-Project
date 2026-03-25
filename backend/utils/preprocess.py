# utils/preprocess.py

import cv2
import numpy as np


def preprocess_image(image_path, img_size):
    """
    Preprocess image for model prediction
    """

    img = cv2.imread(image_path)
    if img is None:
        raise ValueError("Invalid image file")

    img = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)

    img = cv2.resize(img, (img_size, img_size))

    img = img / 255.0

    img = np.expand_dims(img, axis=0).astype(np.float32)

    return img


def load_original_image(image_path):
    """
    Load original image for Grad-CAM overlay
    """

    img = cv2.imread(image_path)
    if img is None:
        raise ValueError("Invalid image file")

    img = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)

    return img
