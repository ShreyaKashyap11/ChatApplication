import { Client } from "@stomp/stompjs";

let stompClient = null;

export const connect = (username, onMessageReceived) => {
  stompClient = new Client({
    brokerURL: "ws://localhost:8080/chat",

    connectHeaders: {
      login: username,   // IMPORTANT
    },

    reconnectDelay: 5000,

    onConnect: () => {
      console.log("Connected as", username);

      stompClient.subscribe("/user/queue/messages", (message) => {
        const msg = JSON.parse(message.body);
        onMessageReceived(msg);
      });
    },

    onStompError: (frame) => {
      console.error("Error:", frame);
    },
  });

  stompClient.activate();
};

export const sendMessage = (message) => {
  if (stompClient && stompClient.connected) {
    stompClient.publish({
      destination: "/app/send",
      body: JSON.stringify(message),
    });
  }
};