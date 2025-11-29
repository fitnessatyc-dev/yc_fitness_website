
let websocket = null;
let messageHandlers = [];
let Savename;
let Savepwd;
// import WebSocket, { WebSocketServer } from 'ws';
const WebSocketManager = () => {
    const connect = (name, pwd) => {
        
      // if (websocket === null) {
      // console.log("document", document.cookie)
        // websocket = new WebSocket(
        //   `ws://socket.ycfitness.xyz/websocket?name=${name}&pwd=${pwd}`);
        websocket = new WebSocket(
          `wss://socket.ycfitness.xyz/websocket?name=${encodeURIComponent(name)}&pwd=${encodeURIComponent(pwd)}`);
        websocket.onopen = () => {
          console.log("WebSocket connected");
          websocket.send(
            '{"event_name": "subscribe","data": {"channels": [], "last": 0}}'
          );
        };
        // websocket.onmessage = (event) => {
        //   messageHandlers.forEach((handler) => handler(event.data));
        // };
      // }

      
    };
  
    const addMessageHandler = (handler) => {
      websocket.onmessage = (event) => {
        handler(event.data)
      };
    };
  
    return {
        websocket,
      connect,
      addMessageHandler,
    };
  };
  
  export default WebSocketManager;