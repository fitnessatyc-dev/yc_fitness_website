
let websocket = null;
let messageHandlers = [];
let Savename;
let Savepwd;
const WebSocketManager = () => {
    const connect = (name, pwd) => {
        
      // if (websocket === null) {
        websocket = new WebSocket(
          `wss://odoo.yc.fitness/websocket?name=${name}&pwd=${pwd}`
        );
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