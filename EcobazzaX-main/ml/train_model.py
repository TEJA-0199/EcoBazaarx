import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_squared_error, r2_score
from xgboost import XGBRegressor
import joblib

# Load dataset
data = pd.read_csv("dataset.csv")

print("Dataset Preview:")
print(data.head())

# Select features
X = data[['price', 'carbon_footprint', 'rating', 'material_score']]

# Target
y = data['eco_score']

# Split dataset
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

print("\nTraining Data Size:", len(X_train))
print("Testing Data Size:", len(X_test))

# ----------------------------
# Random Forest Model
# ----------------------------
rf_model = RandomForestRegressor()
rf_model.fit(X_train, y_train)

rf_predictions = rf_model.predict(X_test)

rf_mse = mean_squared_error(y_test, rf_predictions)
rf_r2 = r2_score(y_test, rf_predictions)

print("\nRandom Forest Results")
print("MSE:", rf_mse)
print("R2 Score:", rf_r2)

# ----------------------------
# XGBoost Model
# ----------------------------
xgb_model = XGBRegressor()
xgb_model.fit(X_train, y_train)

xgb_predictions = xgb_model.predict(X_test)

xgb_mse = mean_squared_error(y_test, xgb_predictions)
xgb_r2 = r2_score(y_test, xgb_predictions)

print("\nXGBoost Results")
print("MSE:", xgb_mse)
print("R2 Score:", xgb_r2)

# ----------------------------
# Choose Best Model
# ----------------------------
if xgb_r2 > rf_r2:
    best_model = xgb_model
    print("\nBest Model: XGBoost")
else:
    best_model = rf_model
    print("\nBest Model: Random Forest")

# Save best model
joblib.dump(best_model, "eco_model.pkl")

print("\nBest model saved as eco_model.pkl")