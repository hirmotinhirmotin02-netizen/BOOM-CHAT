<!DOCTYPE html>
<html>
<head><title>BOOM CHAT</title></head>
<body><h1>🌌 BOOM CHAT</h1><p>Your AI starts here!</p></body>
</html>
<style>
body {
  background: #080d20;
  color: white;
  text-align: center;}
</style>
function send() {
 let m = document.getElementById("msg").value;
 document.getElementById("chat").innerHTML += "<p>"+m+"</p>";
}
</script>
</body>
</html>
<script>
document.title = "BOOM CHAT AI";
console.log("BOOM CHAT Ready");
</script>
<style>
input {
padding: 12px;
border-radius: 10px;
background: #182547;
}
</style>
button {
  padding: 12px 20px;
  background: #654cff;
  color: white;
  border: none;
  cursor: pointer;
}
#chat {
  margin-top: 20px;
  padding: 15px;
  color: white;
  text-align: left;
}
.message {
  margin: 10px;
  padding: 12px;
  border-radius: 12px;
  background: #182547;
}
h1 {
  color: #8b9cff;
  font-size: 30px;
  text-shadow: 0 0 15px blue;
}textarea {
  width: 90%;
  padding: 12px;
  border-radius: 12px;
  background: #182547;
}
textarea:focus {
  outline: 2px solid #654cff;
  color: white;
  box-shadow: 0 0 12px #654cff;
}
.message {
  word-wrap: break-word;
  max-width: 90%;
  margin-bottom: 12px;
  line-height: 1.5;
}
@media (max-width: 600px) {
  body { padding: 10px; }
  h1 { font-size: 25px; }
  input { width: 90%; }
  button { font-size: 16px; }
}
#chat {
  min-height: 300px;
  overflow-y: auto;
  border: 1px solid #34466f;
  border-radius: 15px;
}
body {
  min-height: 100vh;
  margin: 0;
  font-family: Arial, sans-serif;
  overflow-x: hidden;
}
.chat-box {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 15px;
  width: 100%;
}
.chat-box {
  background: #101a35;
  border-radius: 18px;
  min-height: 250px;
  box-shadow: 0 0 20px #293b70;
}
#sendButton {
  border-radius: 50%;
  width: 48px;
  height: 48px;
}
header {
  padding: 15px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
header h2 {
  letter-spacing: 2px;
  color: #a8b5ff;
}
.logo {
  width: 55px;
  height: 55px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: linear-gradient(135deg, blue, purple);
  font-size: 25px;
  font-weight: bold;
  box-shadow: 0 0 20px blue;
}
.loading {
  color: #9daaff;
  text-align: center;
  padding: 12px;
}
.message.user {
  align-self: flex-end;
  background: #493caa;
}
.message.ai {
  align-self: flex-start;
  background: #182547;
}
.send-area {
  display: flex;
  gap: 10px;
  align-items: center;
  padding: 15px;
  background: #111a32;
  border-radius: 15px;
  margin-top: 15px;
  border: 1px solid #465781;
}
::-webkit-scrollbar {
  width: 5px;
}
::-webkit-scrollbar-thumb {
  background: #654cff;
  border-radius: 10px;
}
::selection {
  background: #654cff;
  color: white;
}
.welcome {
  text-align: center;
  padding: 30px 10px;
}
.welcome p {
  color: #aab4ce;
  margin-top: 12px;
}
input::placeholder {
  color: #8996b5;
}
button:hover {
  opacity: 0.85;
}
button:active {
  transform: scale(0.97);
}
#chatArea {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
#status {
  color: #9daaff;
  font-size: 13px;
  text-align: center;
}
#userInput {
  flex: 1;
  min-width: 0;
  color: white;
  border: 1px solid #465781;
}
@keyframes glow {
  0% { box-shadow: 0 0 10px #654cff; }
  50% { box-shadow: 0 0 30px #654cff; }
  100% { box-shadow: 0 0 10px #654cff; }
}
.big-orb {
  animation: glow 3s infinite;
}
#sendButton:hover {
  filter: brightness(1.2);
}
#chatArea {
  scroll-behavior: smooth;
}
@media (max-width: 400px) {
  .topbar {
    padding: 8px;
  }
  .brand h2 {
    font-size: 14px;
  }
  .new-chat {
    padding: 8px;
  }
  .big-orb {
    width: 85px;
    height: 85px;
  }
  .suggestions {
    gap: 6px;
  }
}
.footer {
  opacity: 0.8;
  letter-spacing: 0.5px;
}
.input-area:focus-within {
  border-color: #8b79ff;
  box-shadow: 0 0 15px #654cff55;
}
.suggestion:hover {
  background: #293b70;
  border-color: #8b79ff;
}
.message.ai {
  white-space: pre-wrap;
}
.user-message {
    background: #263b70;
    color: white;
    padding: 12px;
    border-radius: 15px 15px 3px 15px;
    margin-left: auto;
    width: fit-content;
}
.ai-message {
    background: #182547;
    color: #ffffff;
    padding: 12px;
    border-radius: 15px 15px 15px 3px;
    margin-right: auto;
    width: fit-content;
    }
.chat-container {
    display: flex;
    flex-direction: column;
    gap: 15px;
    padding: 15px;
    width: 100%;
    min-height: 70vh;
}
.user-message {
    align-self: flex-end;
    background: #263b70;
    color: white;
    padding: 12px 16px;
    border-radius: 16px;
    max-width: 80%;
}
.ai-message {
    align-self: flex-start;
    background: #182547;
    color: white;
    padding: 12px 16px;
    border-radius: 16px;
    max-width: 80%;
}
.ai-message {
    align-self: flex-start;
    background: #182547;
    color: white;
    padding: 12px 16px;
    border-radius: 16px;
    max-width: 80%;
}
