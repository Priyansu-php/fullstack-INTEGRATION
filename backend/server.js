import express from 'express';

const app = express();

app.get('/',(req, res) => {
    res.send('server is ready!')
});
// list of 5 jokes

app.get('/api/jokes', (req, res) => {
    const jokes = [
        {
          id: 1,
          title: "Atoms",
          content: "Why don't scientists trust atoms? Because they make up everything!"
        },
        {
          id: 2,
          title: "Scarecrow",
          content: "Why did the scarecrow win an award? Because he was outstanding in his field!"
        },
        {
          id: 3,
          title: "Skeleton",
          content: "Why don't skeletons fight each other? They don't have the guts."
        },
        {
          id: 4,
          title: "Spaghetti",
          content: "What do you call fake spaghetti? An impasta!"
        },
        {
          id: 5,
          title: "Bicycle",
          content: "Why did the bicycle fall over? Because it was two-tired!"
        }
      ];
      
    res.json(jokes);
});
 
const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
    });