// 'use client';
// import { useState, useRef, useEffect } from 'react';
// import Link from 'next/link';
// import Image from 'next/image';

// export default function Chatbot() {
//   const [isOpen, setIsOpen] = useState(false);
//   const [currentStep, setCurrentStep] = useState('initial');
//   const [previousSteps, setPreviousSteps] = useState([]);
//   const [chatHistory, setChatHistory] = useState([]);
//   const [isTyping, setIsTyping] = useState(false);
//   const messagesEndRef = useRef(null);

//   // Auto-scroll to bottom when messages change
//   useEffect(() => {
//     messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
//   }, [chatHistory]);

//   const addMessage = (sender, message, options = null) => {
//     setChatHistory(prev => [...prev, { sender, message, options }]);
//   };

//   const handleButtonClick = (nextStep, buttonText, options = null) => {
//     if (buttonText) {
//       addMessage('user', buttonText);
//     }
    
//     setPreviousSteps([...previousSteps, currentStep]);
//     setCurrentStep(nextStep);
    
//     setIsTyping(true);
    
//     setTimeout(() => {
//       renderStep(nextStep, true);
//       setIsTyping(false);
//     }, 800);
//   };

//   const handleRefresh = () => {
//     setChatHistory([]);
//     setCurrentStep('initial');
//     setPreviousSteps([]);
//     setIsTyping(true);
//     setTimeout(() => {
//       addMessage('bot', "Welcome to Startup Singam Season 2 - Tamil Nadu's first Startup Reality Show! What are you looking for today?", getOptions('initial'));
//       setIsTyping(false);
//     }, 500);
//   };

//   const handleBack = () => {
//     if (previousSteps.length > 0) {
//       const prevStep = previousSteps[previousSteps.length - 1];
//       setCurrentStep(prevStep);
//       setPreviousSteps(previousSteps.slice(0, -1));
//       addMessage('user', 'Back');
//       setIsTyping(true);
//       setTimeout(() => {
//         renderStep(prevStep, true);
//         setIsTyping(false);
//       }, 800);
//     }
//   };

//   const handleClose = () => {
//     setIsOpen(false);
//     setChatHistory([]);
//     setCurrentStep('initial');
//     setPreviousSteps([]);
//   };

//   const getOptions = (step) => {
//     let buttons = [];
    
//     switch (step) {
//       case 'initial':
//         buttons = [
//           { text: "I'm a startup Founder", nextStep: 'founder' },
//           { text: "I'm an investor", nextStep: 'investor' }
//         ];
//         break;
//       case 'founder':
//         buttons = [
//           { text: "Yes", nextStep: 'founder-yes' },
//           { text: "No", nextStep: 'founder-no' },
//           { text: "Back", isBack: true }
//         ];
//         break;
//       case 'founder-yes':
//         buttons = [
//           { text: "General query", nextStep: 'general-query' },
//           { text: "View form status", nextStep: 'view-form-status' },
//           { text: "Back", isBack: true }
//         ];
//         break;
//       case 'general-query':
//         buttons = [
//           { text: "About us", link: '/about' },
//           { text: "Upcoming events", link: 'https://instagram.com', target: '_blank' },
//           { text: "Raise a query", link: '/query' },
//           { 
//             text: "Back to main menu", 
//             nextStep: 'initial',
//             isSpecial: true,
//             message: "Thanks for staying connected. All the best on your startup journey💫!"
//           }
//         ];
//         break;
//       case 'view-form-status':
//         buttons = [
//           { text: "Track location", link: '/track' },
//           { 
//             text: "Back to main menu", 
//             nextStep: 'initial',
//             isSpecial: true,
//             message: "Thanks for staying connected. All the best on your startup journey💫!"
//           }
//         ];
//         break;
//       case 'founder-no':
//         buttons = [
//           { text: "Raise a query", link: '/query' },
//           { 
//             text: "Back to main menu", 
//             nextStep: 'initial',
//             isSpecial: true,
//             message: "Thank you! Wishing you an amazing entrepreneurial ride💫!"
//           }
//         ];
//         break;
//       case 'investor':
//         buttons = [
//           { text: "About Startup Singam", link: '/about' },
//           { text: "Join as investor", link: '/investors' },
//           { 
//             text: "Back to main menu", 
//             nextStep: 'initial',
//             isSpecial: true,
//             message: "Thank you for your interest in Startup Singam! We appreciate your support in nurturing Tamil Nadu's startup ecosystem."
//           }
//         ];
//         break;
//       default:
//         buttons = [
//           { text: "I'm a startup Founder", nextStep: 'founder' },
//           { text: "I'm an investor", nextStep: 'investor' }
//         ];
//     }

//     return buttons;
//   };

//   const renderStep = (step = currentStep, addToHistory = false) => {
//     let botMessage = '';
    
//     switch (step) {
//       case 'initial':
//         botMessage = "Welcome to Startup Singam Season 2 - Tamil Nadu's first Startup Reality Show! What are you looking for today?";
//         break;
//       case 'founder':
//         botMessage = 'Have you already applied for Startup Singam Season 2?';
//         break;
//       case 'founder-yes':
//         botMessage = 'Glad to have you onboard ✨!\n\nAre you facing any of the following issues?';
//         break;
//       case 'general-query':
//         botMessage = 'Wanna Know Us Better 💫?';
//         break;
//       case 'view-form-status':
//         botMessage = '📍 You can check your application status here:';
//         break;
//       case 'founder-no':
//         botMessage = "🚫 Phase 1 Applications are Officially Closed!\n\n" + 
//                      "🕐 Phase 2 will be opening shortly - stay tuned!\n\n" + 
//                      "Got questions? Raise your query here.\n\n" + 
//                      "🚀 Be part of our journey to discover Tamil Nadu's next big startup story!";
//         break;
//       case 'investor':
//         botMessage = 'Welcome Investor 💫\n\nHow can I assist you?';
//         break;
//       default:
//         botMessage = "Welcome to Startup Singam Season 2 - Tamil Nadu's first Startup Reality Show! What are you looking for today?";
//     }

//     if (addToHistory) {
//       addMessage('bot', botMessage, getOptions(step));
//     }
//   };

//   const renderOptions = (options) => {
//     if (!options) return null;

//     return (
//       <div className="grid gap-2 mt-2">
//         {options.map((button, index) => {
//           if (button.isBack) {
//             return (
//               <button
//                 key={index}
//                 onClick={handleBack}
//                 className="w-full bg-[#f2f2f3] hover:bg-[#e0e0e0] text-[#1e1d1d] py-2 px-4 rounded-lg transition border border-[#d12429] text-left"
//               >
//                 {button.text}
//               </button>
//             );
//           } else if (button.isSpecial) {
//             return (
//               <button
//                 key={index}
//                 onClick={() => {
//                   addMessage('bot', button.message);
//                   setTimeout(() => {
//                     handleButtonClick(button.nextStep, button.text);
//                   }, 1000);
//                 }}
//                 className="w-full bg-[#204d8d] hover:bg-[#1a3f7a] text-white py-2 px-4 rounded-lg transition text-left"
//               >
//                 {button.text}
//               </button>
//             );
//           } else if (button.link) {
//             return (
//               <Link key={index} href={button.link} passHref target={button.target || ''}>
//                 <button className="w-full bg-[#204d8d] hover:bg-[#1a3f7a] text-white py-2 px-4 rounded-lg transition text-left">
//                   {button.text}
//                 </button>
//               </Link>
//             );
//           } else {
//             return (
//               <button
//                 key={index}
//                 onClick={() => handleButtonClick(button.nextStep, button.text)}
//                 className="w-full bg-[#204d8d] hover:bg-[#1a3f7a] text-white py-2 px-4 rounded-lg transition text-left"
//               >
//                 {button.text}
//               </button>
//             );
//           }
//         })}
//       </div>
//     );
//   };

//   // Initialize chat with welcome message
//   useEffect(() => {
//     if (isOpen && chatHistory.length === 0) {
//       setIsTyping(true);
//       setTimeout(() => {
//         addMessage('bot', "Welcome to Startup Singam Season 2 - Tamil Nadu's first Startup Reality Show! What are you looking for today?", getOptions('initial'));
//         setIsTyping(false);
//       }, 500);
//     }
//   }, [isOpen]);

//   return (
//     <div className="fixed bottom-6 right-6 z-50">
//       {isOpen ? (
//         <div className="w-80 bg-white rounded-lg shadow-xl overflow-hidden border border-[#d12429] flex flex-col h-[500px] transition-all duration-300">
//           {/* Header */}
//           <div className="bg-[#d12429] p-3 text-white flex justify-between items-center">
//             <div className="flex items-center space-x-2">
//               <h3 className="font-semibold">Startup Singam Assistant</h3>
//               <button onClick={handleRefresh} className="text-white hover:text-gray-200 ml-10">
//                 <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
//                   <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd" />
//                 </svg>
//               </button>
//             </div>
//             <button onClick={handleClose} className="text-white hover:text-gray-200">
//               <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
//                 <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
//               </svg>
//             </button>
//           </div>
          
//           {/* Chat area */}
//           <div className="flex-1 p-4 overflow-y-auto bg-[#f5f5f5]">
//             <div className="space-y-3">
//               {chatHistory.map((chat, index) => (
//                 <div 
//                   key={index} 
//                   className={`flex ${chat.sender === 'user' ? 'justify-end' : 'justify-start'} animate-fadeIn`}
//                 >
//                   <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg relative ${chat.sender === 'user' 
//                     ? 'bg-[#d12429] text-white rounded-tr-none' 
//                     : 'bg-white text-gray-800 rounded-tl-none'}`}
//                   >
//                     {chat.sender === 'bot' && (
//                       <div className="absolute -left-3 -top-1 w-6 h-6 rounded-full bg-white border border-gray-200 flex items-center justify-center overflow-hidden">
//                         <Image 
//                           src="/singam.svg"
//                           alt="Logo"
//                           width={24}
//                           height={24}
//                           priority
//                           className="object-contain"
//                         />
//                       </div>
//                     )}
//                     {chat.message.split('\n').map((paragraph, i) => (
//                       <p key={i} className="mb-2 last:mb-0">{paragraph}</p>
//                     ))}
//                     {chat.options && renderOptions(chat.options)}
//                   </div>
//                 </div>
//               ))}
//               {isTyping && (
//                 <div className="flex justify-start">
//                   <div className="bg-white text-gray-800 px-4 py-2 rounded-lg rounded-tl-none relative">
//                     <div className="absolute -left-3 -top-1 w-6 h-6 rounded-full bg-white border border-gray-200 flex items-center justify-center overflow-hidden">
//                       <Image 
//                         src="/singam.svg"
//                         alt="Logo"
//                         width={24}
//                         height={24}
//                         priority
//                         className="object-contain"
//                       />
//                     </div>
//                     <div className="flex space-x-1">
//                       <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '0ms' }}></div>
//                       <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '150ms' }}></div>
//                       <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '300ms' }}></div>
//                     </div>
//                   </div>
//                 </div>
//               )}
//               <div ref={messagesEndRef} />
//             </div>
//           </div>
//         </div>
//       ) : (
//         <button
//           onClick={() => {
//             setIsOpen(true);
//           }}
//           className="bg-[#d12429] hover:bg-[#b51f24] text-white rounded-full p-4 shadow-lg transition hover:scale-105"
//         >
//           <svg
//             xmlns="http://www.w3.org/2000/svg"
//             className="h-8 w-8"
//             fill="none"
//             viewBox="0 0 24 24"
//             stroke="currentColor"
//           >
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               strokeWidth={2}
//               d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
//             />
//           </svg>
//         </button>
//       )}
//     </div>
//   );
// }


'use client';
import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState('initial');
  const [previousSteps, setPreviousSteps] = useState([]);
  const [chatHistory, setChatHistory] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory]);

  const addMessage = (sender, message, options = null) => {
    setChatHistory(prev => [...prev, { sender, message, options }]);
  };

  const handleButtonClick = (nextStep, buttonText, options = null) => {
    if (buttonText) {
      addMessage('user', buttonText);
    }
    
    setPreviousSteps([...previousSteps, currentStep]);
    setCurrentStep(nextStep);
    
    setIsTyping(true);
    
    setTimeout(() => {
      renderStep(nextStep, true);
      setIsTyping(false);
    }, 800);
  };

  const handleRefresh = () => {
    setChatHistory([]);
    setCurrentStep('initial');
    setPreviousSteps([]);
    setIsTyping(true);
    setTimeout(() => {
      addMessage('bot', "Welcome to Startup Singam Season 2 - Tamil Nadu's first Startup Reality Show! What are you looking for today?", getOptions('initial'));
      setIsTyping(false);
    }, 500);
  };

  const handleBack = () => {
    if (previousSteps.length > 0) {
      const prevStep = previousSteps[previousSteps.length - 1];
      setCurrentStep(prevStep);
      setPreviousSteps(previousSteps.slice(0, -1));
      addMessage('user', 'Back');
      setIsTyping(true);
      setTimeout(() => {
        renderStep(prevStep, true);
        setIsTyping(false);
      }, 800);
    }
  };

  const handleClose = () => {
    setIsOpen(false);
    setChatHistory([]);
    setCurrentStep('initial');
    setPreviousSteps([]);
  };

  const getOptions = (step) => {
    let buttons = [];
    
    switch (step) {
      case 'initial':
        buttons = [
          { text: "I'm a startup Founder", nextStep: 'founder' },
          { text: "I'm an investor", nextStep: 'investor' }
        ];
        break;
      case 'founder':
        buttons = [
          { text: "Yes", nextStep: 'founder-yes' },
          { text: "No", nextStep: 'founder-no' },
          { text: "Back", isBack: true }
        ];
        break;
      case 'founder-yes':
        buttons = [
          { text: "General query", nextStep: 'general-query' },
          { text: "View form status", nextStep: 'view-form-status' },
          { text: "Back", isBack: true }
        ];
        break;
      case 'general-query':
        buttons = [
          { text: "About us", link: '/about' },
          { text: "Upcoming events", link: 'https://instagram.com', target: '_blank' },
          { text: "Raise a query", link: '/query' },
          { 
            text: "Back to main menu", 
            nextStep: 'initial',
            isSpecial: true,
            message: "Thanks for staying connected. All the best on your startup journey💫!"
          }
        ];
        break;
      case 'view-form-status':
        buttons = [
          { text: "Track location", link: '/track' },
          { 
            text: "Back to main menu", 
            nextStep: 'initial',
            isSpecial: true,
            message: "Thanks for staying connected. All the best on your startup journey💫!"
          }
        ];
        break;
      case 'founder-no':
        buttons = [
          { text: "Raise a query", link: '/query' },
          { 
            text: "Back to main menu", 
            nextStep: 'initial',
            isSpecial: true,
            message: "Thank you! Wishing you an amazing entrepreneurial ride💫!"
          }
        ];
        break;
      case 'investor':
        buttons = [
          { text: "About Startup Singam", link: '/about' },
          { text: "Join as investor", link: '/investors' },
          { 
            text: "Back to main menu", 
            nextStep: 'initial',
            isSpecial: true,
            message: "Thank you for your interest in Startup Singam! We appreciate your support in nurturing Tamil Nadu's startup ecosystem."
          }
        ];
        break;
      default:
        buttons = [
          { text: "I'm a startup Founder", nextStep: 'founder' },
          { text: "I'm an investor", nextStep: 'investor' }
        ];
    }

    return buttons;
  };

  const renderStep = (step = currentStep, addToHistory = false) => {
    let botMessage = '';
    
    switch (step) {
      case 'initial':
        botMessage = "Welcome to Startup Singam Season 2 - Tamil Nadu's first Startup Reality Show! What are you looking for today?";
        break;
      case 'founder':
        botMessage = 'Have you already applied for Startup Singam Season 2?';
        break;
      case 'founder-yes':
        botMessage = 'Glad to have you onboard ✨!\n\nAre you facing any of the following issues?';
        break;
      case 'general-query':
        botMessage = 'Wanna Know Us Better 💫?';
        break;
      case 'view-form-status':
        botMessage = '📍 You can check your application status here:';
        break;
      case 'founder-no':
        botMessage = "🚫 Phase 1 Applications are Officially Closed!\n\n" + 
                     "🕐 Phase 2 will be opening shortly - stay tuned!\n\n" + 
                     "Got questions? Raise your query here.\n\n" + 
                     "🚀 Be part of our journey to discover Tamil Nadu's next big startup story!";
        break;
      case 'investor':
        botMessage = 'Welcome Investor 💫\n\nHow can I assist you?';
        break;
      default:
        botMessage = "Welcome to Startup Singam Season 2 - Tamil Nadu's first Startup Reality Show! What are you looking for today?";
    }

    if (addToHistory) {
      addMessage('bot', botMessage, getOptions(step));
    }
  };

  const renderOptions = (options) => {
    if (!options) return null;

    return (
      <div className="grid gap-2 mt-2">
        {options.map((button, index) => {
          if (button.isBack) {
            return (
              <button
                key={index}
                onClick={handleBack}
                className="w-full bg-[#f2f2f3] hover:bg-[#e0e0e0] text-[#1e1d1d] py-2 px-4 rounded-lg transition border border-[#d12429] text-left"
              >
                {button.text}
              </button>
            );
          } else if (button.isSpecial) {
            return (
              <button
                key={index}
                onClick={() => {
                  addMessage('bot', button.message);
                  setTimeout(() => {
                    handleButtonClick(button.nextStep, button.text);
                  }, 1000);
                }}
                className="w-full bg-[#204d8d] hover:bg-[#1a3f7a] text-white py-2 px-4 rounded-lg transition text-left"
              >
                {button.text}
              </button>
            );
          } else if (button.link) {
            return (
              <Link key={index} href={button.link} passHref target={button.target || ''}>
                <button className="w-full bg-[#204d8d] hover:bg-[#1a3f7a] text-white py-2 px-4 rounded-lg transition text-left">
                  {button.text}
                </button>
              </Link>
            );
          } else {
            return (
              <button
                key={index}
                onClick={() => handleButtonClick(button.nextStep, button.text)}
                className="w-full bg-[#204d8d] hover:bg-[#1a3f7a] text-white py-2 px-4 rounded-lg transition text-left"
              >
                {button.text}
              </button>
            );
          }
        })}
      </div>
    );
  };

  // Initialize chat with welcome message
  useEffect(() => {
    if (isOpen && chatHistory.length === 0) {
      setIsTyping(true);
      setTimeout(() => {
        addMessage('bot', "Welcome to Startup Singam Season 2 - Tamil Nadu's first Startup Reality Show! What are you looking for today?", getOptions('initial'));
        setIsTyping(false);
      }, 500);
    }
  }, [isOpen]);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen ? (
        <div className="w-80 bg-white rounded-lg shadow-xl overflow-hidden border border-[#d12429] flex flex-col h-[500px] transition-all duration-300">
          {/* Header */}
          <div className="bg-[#d12429] p-3 text-white flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <h3 className="font-semibold">Startup Singam Assistant</h3>
              <button onClick={handleRefresh} className="text-white hover:text-gray-200 ml-10">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
            <button onClick={handleClose} className="text-white hover:text-gray-200">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
          
          {/* Chat area */}
          <div className="flex-1 p-4 overflow-y-auto bg-[#f5f5f5]">
            <div className="space-y-3">
              {chatHistory.map((chat, index) => (
                <div 
                  key={index} 
                  className={`flex ${chat.sender === 'user' ? 'justify-end' : 'justify-start'} animate-fadeIn`}
                >
                  <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg relative ${chat.sender === 'user' 
                    ? 'bg-[#d12429] text-white rounded-tr-none' 
                    : 'bg-white text-gray-800 rounded-tl-none'}`}
                  >
                    {chat.sender === 'bot' && (
                      <div className="absolute -left-3 top-2 w-6 h-6 rounded-full bg-white border border-gray-200 flex items-center justify-center overflow-hidden">
                        <Image 
                          src="/singam.svg"
                          alt="Logo"
                          width={24}
                          height={24}
                          priority
                          className="object-contain"
                        />
                      </div>
                    )}
                    {chat.message.split('\n').map((paragraph, i) => (
                      <p key={i} className="mb-2 last:mb-0">{paragraph}</p>
                    ))}
                    {chat.options && renderOptions(chat.options)}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white text-gray-800 px-4 py-2 rounded-lg rounded-tl-none relative">
                    <div className="absolute -left-3 top-2 w-6 h-6 rounded-full bg-white border border-gray-200 flex items-center justify-center overflow-hidden">
                      <Image 
                        src="/singam.svg"
                        alt="Logo"
                        width={24}
                        height={24}
                        priority
                        className="object-contain"
                      />
                    </div>
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '0ms' }}></div>
                      <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '150ms' }}></div>
                      <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '300ms' }}></div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          </div>
        </div>
      ) : (
        <button
          onClick={() => {
            setIsOpen(true);
          }}
          className="bg-[#d12429] hover:bg-[#b51f24] text-white rounded-full p-4 shadow-lg transition hover:scale-105"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-8 w-8"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
            />
          </svg>
        </button>
      )}
    </div>
  );
}