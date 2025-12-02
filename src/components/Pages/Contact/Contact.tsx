import { Box, Button, FormControl, TextField, Typography } from "@mui/material";
import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";

const GOOGLE_FORM_ACTION_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSdV6GJwtjXpb9p_2BZGcloBpwsCY4orNxXYYt4zJrJrPnQIVg/formResponse";
const NAME_FIELD_ID = "entry.2005620554";
const EMAIL_FIELD_ID = "entry.1045781291";
const MESSAGE_FIELD_ID = "entry.839337160";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"success" | "error" | null>(
    null
  );

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    const payload = new URLSearchParams();
    payload.append(NAME_FIELD_ID, formData.name);
    payload.append(EMAIL_FIELD_ID, formData.email);
    payload.append(MESSAGE_FIELD_ID, formData.message);

    try {
      await fetch(GOOGLE_FORM_ACTION_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: payload.toString(),
      });

      // The fetch succeeded (meaning the request was sent)
      setSubmitStatus("success");
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("Submission error:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#0f172a",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: 3,
      }}
    >
      <Box
        sx={{
          width: "100%",
          maxWidth: 500,
          bgcolor: "#172033",
          p: 4,
          borderRadius: 3,
          boxShadow: "0px 4px 20px rgba(0,0,0,0.4)",
        }}
      >
        <Typography
          variant="h4"
          fontWeight={700}
          mb={3}
          textAlign="center"
          sx={{ color: "#00eaff" }}
        >
          Contact Me
        </Typography>

        <form onSubmit={handleSubmit}>
          <FormControl fullWidth>
            <TextField
              label="Your Name"
              required
              variant="outlined"
              fullWidth
              name="name"
              value={formData.name}
              onChange={handleChange}
              sx={{
                mb: 2,
                "& .MuiOutlinedInput-root": {
                  "& fieldset": { borderColor: "#00eaff" },
                  "&:hover fieldset": { borderColor: "#00cce0" },
                  "&.Mui-focused fieldset": { borderColor: "#00eaff" },
                },
                "& .MuiInputLabel-root": { color: "#fff" },
                "& .MuiInputBase-input": {
                  color: "#fff",
                },
                "& .MuiInputLabel-root.Mui-focused": { color: "#00eaff" },
              }}
            />

            <TextField
              label="Your Email"
              required
              variant="outlined"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              fullWidth
              sx={{
                mb: 2,
                "& .MuiOutlinedInput-root": {
                  "& fieldset": { borderColor: "#00eaff" },
                  "&:hover fieldset": { borderColor: "#00cce0" },
                  "&.Mui-focused fieldset": { borderColor: "#00eaff" },
                },
                "& .MuiInputLabel-root": { color: "#fff" },
                "& .MuiInputBase-input": {
                  color: "#fff",
                },
                "& .MuiInputLabel-root.Mui-focused": { color: "#00eaff" },
              }}
            />

            <TextField
              label="Your Message"
              required
              multiline
              rows={4}
              variant="outlined"
              fullWidth
              name="message"
              value={formData.message}
              onChange={handleChange}
              sx={{
                mb: 3,
                "& .MuiOutlinedInput-root": {
                  "& fieldset": { borderColor: "#00eaff" },
                  "&:hover fieldset": { borderColor: "#00cce0" },
                  "&.Mui-focused fieldset": { borderColor: "#00eaff" },
                },
                "& .MuiInputLabel-root": { color: "#fff" },
                "& .MuiInputBase-input": {
                  color: "#fff",
                },
                "& .MuiInputLabel-root.Mui-focused": { color: "#00eaff" },
                color: "white",
              }}
            />
            {/* Display submission status */}
            {submitStatus === "success" && (
              <Typography color="success.main" mb={2} textAlign="center">
                Message sent successfully!
              </Typography>
            )}
            {submitStatus === "error" && (
              <Typography color="error.main" mb={2} textAlign="center">
                Please try again.
              </Typography>
            )}

            <Button
              variant="contained"
              size="large"
              type="submit"
              disabled={isSubmitting}
              sx={{
                bgcolor: "#00eaff",
                color: "#000",
                fontWeight: 700,
                py: 1.2,
                ":hover": {
                  bgcolor: "#00cce0",
                },
              }}
            >
              {isSubmitting ? "Sending..." : "Send Message"}
            </Button>
          </FormControl>
        </form>
      </Box>
    </Box>
  );
};

export default Contact;
