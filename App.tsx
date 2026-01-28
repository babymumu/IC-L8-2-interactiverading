import React, { useState, useEffect, useRef } from 'react';
import { storyNodes } from './gameData';
import { GameState, StoryNode } from './types';
import { TypingEffect } from './components/TypingEffect';
import { Inventory } from './components/Inventory';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    currentNodeId: 'start',
    inventory: [],
    history: [], // Started empty, will load initial node on mount
    isTyping: false,
  });

  const scrollRef = useRef<HTMLDivElement>(null);

  // Initialize the game
  useEffect(() => {
    const startNode = storyNodes['start'];
    setGameState(prev => ({
      ...prev,
      isTyping: true,
      history: [{ type: 'bot', text: startNode.text }]
    }));
  }, []);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [gameState.history, gameState.isTyping]);

  const handleChoice = (nextNodeId: string, choiceText: string) => {
    const nextNode = storyNodes[nextNodeId];
    
    // Add user's choice to history immediately
    setGameState(prev => ({
      ...prev,
      history: [...prev.history, { type: 'user', text: choiceText }],
      isTyping: true // Lock input while bot "thinks/types"
    }));

    // Simulate network/thinking delay for realism
    setTimeout(() => {
      setGameState(prev => {
        const newInventory = [...prev.inventory];
        if (nextNode.itemReceived && !newInventory.includes(nextNode.itemReceived)) {
            newInventory.push(nextNode.itemReceived);
        }

        return {
          ...prev,
          currentNodeId: nextNodeId,
          inventory: newInventory,
          history: [...prev.history, { type: 'bot', text: nextNode.text }],
        };
      });
    }, 600);
  };

  const handleTypingComplete = () => {
    setGameState(prev => ({ ...prev, isTyping: false }));
  };

  const handleRestart = () => {
     const startNode = storyNodes['start'];
     setGameState({
        currentNodeId: 'start',
        inventory: [],
        history: [{ type: 'bot', text: startNode.text }],
        isTyping: true,
     });
  };

  const currentNode = storyNodes[gameState.currentNodeId];

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col items-center p-4 sm:p-6 relative overflow-hidden">
      
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-5">
        <div className="absolute top-10 left-10 text-9xl text-white font-black rotate-12">?</div>
        <div className="absolute bottom-20 right-20 text-9xl text-white font-black -rotate-12">?</div>
      </div>

      <Inventory items={gameState.inventory} />

      <header className="w-full max-w-2xl mb-4 flex justify-between items-center z-10 border-b border-gray-800 pb-4">
        <div>
           <h1 className="text-xl sm:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
             The Missing Diary
           </h1>
           <p className="text-gray-500 text-sm">谁拿了我的日记？</p>
        </div>
        {gameState.currentNodeId !== 'start' && (
             <button 
                onClick={handleRestart}
                className="text-xs text-gray-500 hover:text-red-400 transition-colors"
             >
                Restart (再来)
             </button>
        )}
      </header>

      {/* Main Chat Area */}
      <main 
        ref={scrollRef}
        className="flex-1 w-full max-w-2xl bg-gray-900/50 rounded-xl overflow-y-auto mb-36 sm:mb-32 scroll-smooth scrollbar-hide p-2"
      >
        <div className="flex flex-col gap-4 pb-4">
          {gameState.history.map((msg, idx) => {
            const isLast = idx === gameState.history.length - 1;
            const isBot = msg.type === 'bot';
            
            return (
              <div 
                key={idx} 
                className={`flex w-full ${isBot ? 'justify-start' : 'justify-end'} animate-in fade-in slide-in-from-bottom-2 duration-300`}
              >
                <div 
                  className={`max-w-[85%] sm:max-w-[80%] rounded-2xl px-5 py-3.5 shadow-md ${
                    isBot 
                      ? 'bg-gray-800 text-gray-100 rounded-tl-none border border-gray-700' 
                      : 'bg-blue-600 text-white rounded-tr-none'
                  }`}
                >
                  {isBot && isLast && gameState.isTyping ? (
                    <TypingEffect text={msg.text} onComplete={handleTypingComplete} />
                  ) : (
                    <div className="whitespace-pre-wrap leading-relaxed">{msg.text}</div>
                  )}
                  
                  {isBot && isLast && !gameState.isTyping && currentNode.itemReceived && (
                      <div className="mt-3 pt-3 border-t border-gray-600 text-yellow-400 text-sm flex items-center animate-pulse">
                         <span className="mr-2">+</span> 你现在有：{currentNode.itemReceived}
                      </div>
                  )}
                </div>
              </div>
            );
          })}
          
          {gameState.isTyping && (
             <div className="flex justify-start w-full">
                 <div className="bg-gray-800 rounded-2xl rounded-tl-none px-4 py-3 flex gap-1 items-center">
                    <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                    <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                    <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                 </div>
             </div>
          )}
        </div>
      </main>

      {/* Control Area (Sticky Bottom) */}
      <footer className="fixed bottom-0 left-0 w-full p-4 sm:p-6 bg-gradient-to-t from-gray-900 via-gray-900 to-transparent z-20 flex justify-center">
        <div className="w-full max-w-2xl grid grid-cols-1 sm:grid-cols-2 gap-3">
          {!gameState.isTyping && !currentNode.isEnding && currentNode.choices.map((choice, idx) => (
            <button
              key={idx}
              onClick={() => handleChoice(choice.nextNodeId, choice.text.split('(')[0].trim())}
              className="group relative flex items-center justify-center p-4 bg-gray-800 hover:bg-gray-700 border border-gray-600 hover:border-blue-500 rounded-xl transition-all duration-200 active:scale-95 shadow-lg"
            >
              <div className="text-left">
                <span className="block text-blue-100 font-medium">{choice.text}</span>
              </div>
              <div className="absolute right-3 opacity-0 group-hover:opacity-100 transition-opacity text-blue-400">
                →
              </div>
            </button>
          ))}
          
          {currentNode.isEnding && !gameState.isTyping && (
             <button
              onClick={handleRestart}
              className="col-span-1 sm:col-span-2 p-4 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl shadow-lg transition-transform active:scale-95"
            >
              Play Again (再玩一次)
            </button>
          )}
        </div>
      </footer>
    </div>
  );
};

export default App;