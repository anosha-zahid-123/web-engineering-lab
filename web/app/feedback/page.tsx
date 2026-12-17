import { getFeedback } from "@/lib/feedback";
import { saveFeedback } from "./actions";

export const metadata = {
  title: "Feedback",
};

export default async function FeedbackPage() {
  const feedbackList = await getFeedback();

  return (
    <section>
      <h1>Send Feedback</h1>

      <form action={saveFeedback}>
        <label htmlFor="name">Your Name</label>
        <input type="text" id="name" name="name" required />

        <label htmlFor="message">Your Feedback</label>
        <textarea id="message" name="message" required />

        <button type="submit">Submit Feedback</button>
      </form>

      <h2>Previous Feedback</h2>

      {feedbackList.length === 0 ? (
        <p>No feedback yet.</p>
      ) : (
        <ul>
          {feedbackList.map((item, index) => (
            <li key={index}>
              <strong>{item.name}</strong>
              <p>{item.message}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
