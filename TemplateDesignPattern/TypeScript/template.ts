// 1. Base class (Template)
abstract class ModelTrainer {
  // template method
  trainPipeline(dataPath: string): void {
    this.loadData(dataPath);
    this.preprocessData();
    this.trainModel();      // subclass
    this.evaluateModel();   // subclass
    this.saveModel();       // default/override
  }

  protected loadData(path: string): void {
    console.log(`[Common] Loading dataset from ${path}`);
  }

  protected preprocessData(): void {
    console.log(`[Common] Splitting into train/test and normalizing`);
  }

  protected abstract trainModel(): void;
  protected abstract evaluateModel(): void;

  protected saveModel(): void {
    console.log(`[Common] Saving model to disk as default format`);
  }
}

// 2. Neural Network
class NeuralNetworkTrainer extends ModelTrainer {
  protected trainModel(): void {
    console.log(`[NeuralNet] Training Neural Network for 100 epochs`);
  }

  protected evaluateModel(): void {
    console.log(`[NeuralNet] Evaluating accuracy and loss`);
  }

  protected saveModel(): void {
    console.log(`[NeuralNet] Saving weights as .h5 file`);
  }
}

// 3. Decision Tree
class DecisionTreeTrainer extends ModelTrainer {
  protected trainModel(): void {
    console.log(`[DecisionTree] Building tree with max_depth=5`);
  }

  protected evaluateModel(): void {
    console.log(`[DecisionTree] Computing precision/recall`);
  }
}

console.log("=== Neural Network Training ===");
const nnTrainer = new NeuralNetworkTrainer();
nnTrainer.trainPipeline("data/images/");

console.log("\n=== Decision Tree Training ===");
const dtTrainer = new DecisionTreeTrainer();
dtTrainer.trainPipeline("data/iris.csv");