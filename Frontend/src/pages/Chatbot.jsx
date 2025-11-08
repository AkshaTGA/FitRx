import Button from "../components/Button";

const ChatbotScreen = () => {
  return (
    <div className="p-4 h-full flex flex-col">
      <div className="flex-grow space-y-4 overflow-y-auto mb-4">
        <div className="flex justify-start">
          <div className="bg-gray-200 dark:bg-gray-700 p-3 rounded-lg max-w-[80%]">
            <p className="text-sm text-gray-900 dark:text-white">
              Hi! I'm your AI fitness assistant. How can I help you today?
            </p>
          </div>
        </div>
        <div className="flex justify-end">
          <div className="bg-indigo-500 p-3 rounded-lg max-w-[80%]">
            <p className="text-sm text-white">
              What's a good post-workout meal?
            </p>
          </div>
        </div>
        <div className="flex justify-start">
          <div className="bg-gray-200 dark:bg-gray-700 p-3 rounded-lg max-w-[80%]">
            <p className="text-sm text-gray-900 dark:text-white">
              A great post-workout meal includes protein and carbs. Something
              like grilled chicken with quinoa or a protein shake with a banana
              is ideal!
            </p>
          </div>
        </div>
      </div>
      <div className="flex gap-2 border-t border-gray-200 dark:border-gray-700 pt-4">
        <input
          type="text"
          placeholder="Ask me anything..."
          className="flex-grow bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2 text-sm text-gray-900 dark:text-white focus:ring-1 focus:ring-indigo-500 focus:border-transparent outline-none transition"
        />
        <Button>Send</Button>
      </div>
    </div>
  );
};

export default ChatbotScreen;
