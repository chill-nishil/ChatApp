import { addDoc, collection, onSnapshot, orderBy, query, serverTimestamp } from "firebase/firestore";
import React, { useEffect, useState } from "react";
import { Button, FlatList, StyleSheet, Text, TextInput, View } from "react-native";
import { db } from "../firebaseConfig";

type Message = {
id: string;
text?: string;
createdAt?: any;
};

export default function ChatScreen() {
const [messages, setMessages] = useState<Message[]>([]);
const [message, setMessage] = useState<string>("");

useEffect(() => {
const q = query(collection(db, "messages"), orderBy("createdAt", "asc"));

const unsubscribe = onSnapshot(q, snapshot => {
  const list: Message[] = snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data(),
  }));
  setMessages(list);
});

return () => unsubscribe();


}, []);

const sendMessage = async () => {
if (message.trim().length === 0) return;

await addDoc(collection(db, "messages"), {
  text: message,
  createdAt: serverTimestamp(),
});

setMessage("");


};

return (
<View style={styles.container}>
<FlatList
data={messages}
keyExtractor={(item) => item.id}
renderItem={({ item }) => (
<View style={styles.message}>
<Text>{item.text}</Text>
</View>
)}
/>

  <View style={styles.row}>
    <TextInput
      placeholder="Type message"
      value={message}
      onChangeText={setMessage}
      style={styles.input}
    />
    <Button title="Send" onPress={sendMessage} />
  </View>
</View>


);
}

const styles = StyleSheet.create({
container: {
flex: 1,
padding: 16,
backgroundColor: "white",
},
message: {
padding: 10,
backgroundColor: "#E5F3FD",
borderRadius: 6,
marginVertical: 4,
},
row: {
flexDirection: "row",
marginTop: 10,
},
input: {
flex: 1,
borderWidth: 1,
borderColor: "#ccc",
borderRadius: 6,
paddingHorizontal: 10,
marginRight: 10,
},
});