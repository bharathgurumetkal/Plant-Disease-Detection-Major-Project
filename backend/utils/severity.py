# utils/severity.py

import numpy as np
import cv2


def get_leaf_mask(original_img):

    hsv = cv2.cvtColor(original_img, cv2.COLOR_RGB2HSV)

    lower_green = np.array([25, 40, 40])
    upper_green = np.array([85, 255, 255])

    leaf_mask = cv2.inRange(hsv, lower_green, upper_green)

    kernel = np.ones((5, 5), np.uint8)
    leaf_mask = cv2.morphologyEx(leaf_mask, cv2.MORPH_CLOSE, kernel)
    leaf_mask = cv2.morphologyEx(leaf_mask, cv2.MORPH_OPEN, kernel)

    return leaf_mask


def calculate_severity(heatmap, original_img, percentile=85):

    heatmap_resized = cv2.resize(
        heatmap,
        (original_img.shape[1], original_img.shape[0])
    )

    threshold = np.percentile(heatmap_resized, percentile)

    damage_mask = (heatmap_resized >= threshold).astype("uint8") * 255

    leaf_mask = get_leaf_mask(original_img)

    damage_mask = cv2.bitwise_and(damage_mask, leaf_mask)

    leaf_pixels = np.sum(leaf_mask > 0)
    damage_pixels = np.sum(damage_mask > 0)

    if leaf_pixels == 0:
        damage_percent = 0
    else:
        damage_percent = (damage_pixels / leaf_pixels) * 100

    if damage_percent <= 5:
        severity_level = "Healthy / Very Mild"
    elif damage_percent <= 20:
        severity_level = "Mild"
    elif damage_percent <= 50:
        severity_level = "Moderate"
    else:
        severity_level = "Severe"

    return {
        "severity_percentage": round(float(damage_percent), 2),
        "severity_level": severity_level
    }
