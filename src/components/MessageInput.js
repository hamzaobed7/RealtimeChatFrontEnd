import { useState } from "react";
import { Box, TextField, IconButton } from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import useChat from "../Hooks/useChat";

export default function MessageInput() {
  const [text, setText] = useState("");
  const { sendMessage } = useChat();

  const submit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    await sendMessage(text);
    setText("");
  };

  return (
    <Box
      component="form"
      onSubmit={submit}
      sx={{
        p: 2,
        bgcolor: "#000000",
        borderTop: "1px solid #000000",
        display: "flex",
        alignItems: "center",
        gap: 1.5,
      }}
    >
      <TextField
        fullWidth
        variant="outlined"
        size="small"
        placeholder="اكتب رسالة..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        autoComplete="off"
        sx={{
          "& .MuiOutlinedInput-root": {
            borderRadius: "24px",
            bgcolor: "#000000",
            color:"white",
            border:'2px solid blue',
            px: 2,
          },
        }}
      />
      <IconButton
        type="submit"
        color="primary"
        disabled={!text.trim()}
        sx={{
          bgcolor: text.trim() ? "#007fff" : "transparent",
          color: text.trim() ? "#fff" : "#b0b3b8",
          "&:hover": {
            bgcolor: text.trim() ? "#0066cc" : "transparent",
          },
          p: 1.2,
        }}
      >
        <SendIcon sx={{ fontSize: 20, transform: "rotate(180deg)" }} />
      </IconButton>
    </Box>
  );
}