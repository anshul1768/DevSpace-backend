import { Server } from "@hocuspocus/server";

const hocuspocus = new Server({
  port: 1234,

  async onConnect({ documentName, socketId }) {
    console.log("Client Connected");
    console.log("document: ", documentName);
    console.log("Socket: ", socketId);
  },
  async onDisconnect({ documentName, socketId }) {
    console.log("Client disconnected");
    console.log("Document:", documentName);
    console.log("Socket:", socketId);
  },
});

hocuspocus.listen();

console.log("Hocuspocus Server is running........");
