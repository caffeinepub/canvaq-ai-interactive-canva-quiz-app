import List "mo:core/List";

actor {
  type Question = {
    questionText : Text;
    options : [Text];
    correctAnswerIndex : Nat;
  };

  let questions = List.fromArray<Question>([
    {
      questionText = "What is Canva primarily used for?";
      options = ["Video editing", "Graphic design", "Writing essays", "Making music"];
      correctAnswerIndex = 1;
    },
    {
      questionText = "How do you add text to a design in Canva?";
      options = [
        "Click the 'Text' button",
        "Use the 'Paint' tool",
        "Press the spacebar",
        "Click 'Export' button"
      ];
      correctAnswerIndex = 0;
    },
    {
      questionText = "What file types can you upload to Canva?";
      options = [
        "Only .jpg",
        "Only .png",
        ".jpg and .png",
        "Images, videos, and audio"
      ];
      correctAnswerIndex = 3;
    },
    {
      questionText = "How can you share designs with others in Canva?";
      options = [
        "By printing them",
        "Using the 'Share' button",
        "Through postal mail",
        "Screenshot only"
      ];
      correctAnswerIndex = 1;
    },
    {
      questionText = "What feature allows you to use pre-made layouts?";
      options = [
        "Photos",
        "Elements",
        "Templates",
        "Uploads"
      ];
      correctAnswerIndex = 2;
    },
    {
      questionText = "How do you change the background color?";
      options = [
        "Right-click the canvas",
        "Use the 'Background' tool",
        "Double-click the mouse",
        "Change print settings"
      ];
      correctAnswerIndex = 1;
    },
    {
      questionText = "What does the 'Download' button do?";
      options = [
        "Saves the design as a file",
        "Deletes design",
        "Adds more text",
        "Prints design immediately"
      ];
      correctAnswerIndex = 0;
    },
    {
      questionText = "What can you NOT do with Canva?";
      options = [
        "Change fonts and colors",
        "Create music tracks",
        "Add images and graphics",
        "Share designs online"
      ];
      correctAnswerIndex = 1;
    },
  ]);

  public query func getQuestions() : async [Question] {
    questions.toArray();
  };
};
