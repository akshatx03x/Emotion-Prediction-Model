# Dataset Documentation

## Overview
The training dataset `train.txt` contains labeled emotional text samples used for training the Logistic Regression and CountVectorizer model.

## File Format
- **Format**: Semicolon-separated (`sep=";"`) plain text file.
- **Columns**: `text;emotions`
  - `text`: Raw input sentence / phrase.
  - `emotions`: String emotion label (`sadness`, `anger`, `love`, `surprise`, `fear`, `joy`).

## Label Mapping
| Integer Code | Emotion Label | Description |
|---|---|---|
| 0 | sadness | Sorrow, distress, grief, or feeling low |
| 1 | anger | Frustration, rage, resentment, or hostility |
| 2 | love | Affection, romantic warmth, or tenderness |
| 3 | surprise | Astonishment, unexpected outcomes, or shock |
| 4 | fear | Vulnerability, terror, dread, or apprehension |
| 5 | joy | Happiness, celebration, optimism, or delight |

## Loading Example
```python
import pandas as pd

df = pd.read_csv("train.txt", sep=";", header=None, names=["text", "emotions"])
print(df.head())
print(df["emotions"].value_counts())
```
