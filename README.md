# React Interview Test — Optimise the Multiselect List

## Setup
```
npm install
npm run dev
```

## Candidate ke liye task
`src/UserList.jsx` me users ki list hai. Backend (`src/api.js`, fake) ek hi call me **500 users** bhejta hai
(name, contact, role, salary, checked). Har card par checkbox hai. Neeche ek floating button hai; usay press karne par
selected user ids console me print hoti hain.

Feature **kaam karta hai**, lekin slow hai: **ek checkbox select karne par poori list (500 cards) re-render hoti hai.**
Har card par laal `renders: N` counter dikhta hai — is se check karein.

**Aap ka kaam:**
Is component ko poori tarah optimise karein taake **re-renders kam se kam** hon.
Feature ka behaviour same rahe (checkbox, floating button, console me ids).

