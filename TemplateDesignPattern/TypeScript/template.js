"use strict";
// 1. Base class (Template)
class ModelTrainer {
    // template method
    trainPipeline(dataPath) {
        this.loadData(dataPath);
        this.preprocessData();
        this.trainModel(); // subclass
        this.evaluateModel(); // subclass
        this.saveModel(); // default/override
    }
    loadData(path) {
        console.log(`[Common] Loading dataset from ${path}`);
    }
    preprocessData() {
        console.log(`[Common] Splitting into train/test and normalizing`);
    }
    saveModel() {
        console.log(`[Common] Saving model to disk as default format`);
    }
}
// 2. Neural Network
class NeuralNetworkTrainer extends ModelTrainer {
    trainModel() {
        console.log(`[NeuralNet] Training Neural Network for 100 epochs`);
    }
    evaluateModel() {
        console.log(`[NeuralNet] Evaluating accuracy and loss`);
    }
    saveModel() {
        console.log(`[NeuralNet] Saving weights as .h5 file`);
    }
}
// 3. Decision Tree
class DecisionTreeTrainer extends ModelTrainer {
    trainModel() {
        console.log(`[DecisionTree] Building tree with max_depth=5`);
    }
    evaluateModel() {
        console.log(`[DecisionTree] Computing precision/recall`);
    }
}
console.log("=== Neural Network Training ===");
const nnTrainer = new NeuralNetworkTrainer();
nnTrainer.trainPipeline("data/images/");
console.log("\n=== Decision Tree Training ===");
const dtTrainer = new DecisionTreeTrainer();
dtTrainer.trainPipeline("data/iris.csv");
