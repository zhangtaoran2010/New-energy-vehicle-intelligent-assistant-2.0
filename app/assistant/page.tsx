"use client"

export default function AssistantPage() {
  return (
    <div style={{ width: "100%", height: "100%", minHeight: "100vh" }}>
      <iframe
        src="https://udify.app/chatbot/b8VnwAvNvsavMMRS"
        style={{ width: "100%", height: "100%", minHeight: "700px" }}
        frameBorder={0}
        allow="microphone"
      />
      <noscript>
        需要启用 JavaScript 才能显示聊天窗口。
        <a href="https://udify.app/chatbot/b8VnwAvNvsavMMRS" target="_blank" rel="noreferrer">点击在新窗口打开</a>
      </noscript>
    </div>
  )
}
