import React from "react";
import { Outlet } from "react-router-dom";

function ChatLayout() {
  return (
    <div>
      <h1>Chat Layout</h1>
      <Outlet /> {/* 👈 این برای نمایش صفحات داخلی لازمه */}
    </div>
  );
}

export default ChatLayout;
