from flask import Flask, request, jsonify
from flask_cors import CORS
from pymongo import MongoClient
from bson import ObjectId
from dotenv import load_dotenv
import os

load_dotenv()

app = Flask(__name__)
CORS(app)

client = MongoClient(os.getenv("MONGO_URI"))
db = client["rtspOverlayDB"]
collection = db["overlays"]

# CREATE
@app.route("/overlays", methods=["POST"])
def create_overlay():
    data = request.json
    result = collection.insert_one(data)
    return jsonify({"id": str(result.inserted_id)})

# READ
@app.route("/overlays", methods=["GET"])
def get_overlays():
    overlays = []
    for o in collection.find():
        o["_id"] = str(o["_id"])
        overlays.append(o)
    return jsonify(overlays)

# UPDATE
@app.route("/overlays/<id>", methods=["PUT"])
def update_overlay(id):
    collection.update_one(
        {"_id": ObjectId(id)},
        {"$set": request.json}
    )
    return jsonify({"status": "updated"})

# DELETE
@app.route("/overlays/<id>", methods=["DELETE"])
def delete_overlay(id):
    collection.delete_one({"_id": ObjectId(id)})
    return jsonify({"status": "deleted"})

if __name__ == "__main__":
    app.run(debug=True, port=5000)
