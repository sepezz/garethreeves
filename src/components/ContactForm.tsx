import type { FormEvent } from "react";
import { Alert, Box, Button, Link, Paper, Stack, TextField, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { CONTACT_EMAIL } from "../constants/site";
import { useContact } from "./ContactProvider";

export const ContactForm = (): JSX.Element => {
  const { fields, change, submit, submitting, status } = useContact();
  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    void submit();
  };
  return (
    <Paper variant="outlined" sx={{ p: { xs: 2.5, sm: 4 }, borderRadius: 2 }}>
      <Box component="form" name="contact" method="POST" action="/enquiry-sent.html"
        onSubmit={handleSubmit} aria-busy={submitting}>
        <input type="hidden" name="form-name" value="contact" />
        <Box sx={{ display: "none" }} aria-hidden="true">
          <label>Leave this field empty<input name="bot-field" value={fields["bot-field"]} onChange={(event) => change("bot-field", event.target.value)} autoComplete="off" tabIndex={-1} /></label>
        </Box>
        <Stack spacing={3}>
          <Typography variant="body2" color="text.secondary">Fields marked * are required. An approximate word count is fine.</Typography>
          {status === "success" && <Alert severity="success" role="status">Thank you for your enquiry. Your message has been sent, and I’ll be in touch soon.</Alert>}
          {status === "error" && <Alert severity="error">Your message could not be sent. Your details are still here: please try again, or <Link href={`mailto:${CONTACT_EMAIL}`}>email me</Link>.</Alert>}
          <Box component="fieldset" disabled={submitting} sx={{ border: 0, p: 0, m: 0, minWidth: 0 }}>
            <Stack spacing={2.75}>
              <TextField id="contact-name" label="Your name" name="name" autoComplete="name" value={fields.name} onChange={(e) => change("name", e.target.value)} required inputProps={{ maxLength: 200 }} />
              <TextField id="contact-email" label="Email address" name="email" type="email" autoComplete="email" value={fields.email} onChange={(e) => change("email", e.target.value)} required inputProps={{ maxLength: 320 }} />
              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <TextField id="contact-word-count" label="Word count (optional)" name="wordCount" value={fields.wordCount} onChange={(e) => change("wordCount", e.target.value)} inputProps={{ inputMode: "numeric", maxLength: 40 }} />
                <TextField id="contact-deadline" label="Deadline (optional)" name="deadline" type="date" InputLabelProps={{ shrink: true }} value={fields.deadline} onChange={(e) => change("deadline", e.target.value)} />
              </Stack>
              <TextField id="contact-message" label="About your project" name="message" value={fields.message} onChange={(e) => change("message", e.target.value)} multiline minRows={4} required
                helperText="Tell me what you’re writing, who it is for and anything you would like me to check." inputProps={{ maxLength: 10000 }} />
              <TextField id="contact-sample" label="Writing sample (optional)" name="sample" value={fields.sample} onChange={(e) => change("sample", e.target.value)} multiline minRows={5}
                helperText="Paste around 500 words from the middle of your work. Leave out personal or confidential details that are not needed for a quote." inputProps={{ maxLength: 15000 }} />
            </Stack>
          </Box>
          <Typography variant="body2" color="text.secondary">
            I use the information you send to respond to your enquiry and discuss your project. <Link component={RouterLink} to="/privacy" sx={{ display: "inline-block" }}>Read my privacy notice</Link>.
          </Typography>
          <Box><Button type="submit" variant="contained" disabled={submitting}>{submitting ? "Sending…" : "Send enquiry"}</Button></Box>
        </Stack>
      </Box>
    </Paper>
  );
};
