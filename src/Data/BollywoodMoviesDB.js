
const bollywoodMoviesDB = [
  {
    "id": 11,
    "title": "3 Idiots",
    "year": 2009,
    "genre": "Comedy",
    "director": "Rajkumar Hirani",
    "cast": ["Aamir Khan", "R. Madhavan", "Sharman Joshi"],
    "rating": 8.4,
    "image": "https://placehold.co/300x450?text=3+Idiots",
    "favorite": false
  },
  {
    "id": 12,
    "title": "Dangal",
    "year": 2016,
    "genre": "Drama",
    "director": "Nitesh Tiwari",
    "cast": ["Aamir Khan", "Fatima Sana Shaikh", "Sanya Malhotra"],
    "rating": 8.3,
    "image": "https://placehold.co/300x450?text=Dangal",
    "favorite": false
  },
  {
    "id": 13,
    "title": "Zindagi Na Milegi Dobara",
    "year": 2011,
    "genre": "Adventure",
    "director": "Zoya Akhtar",
    "cast": ["Hrithik Roshan", "Farhan Akhtar", "Abhay Deol"],
    "rating": 8.2,
    "image": "https://placehold.co/300x450?text=ZNMD",
    "favorite": false
  },
  {
    "id": 14,
    "title": "Queen",
    "year": 2013,
    "genre": "Comedy",
    "director": "Vikas Bahl",
    "cast": ["Kangana Ranaut", "Rajkummar Rao"],
    "rating": 8.1,
    "image": "https://placehold.co/300x450?text=Queen",
    "favorite": false
  },
  {
    "id": 15,
    "title": "Andhadhun",
    "year": 2018,
    "genre": "Thriller",
    "director": "Sriram Raghavan",
    "cast": ["Ayushmann Khurrana", "Tabu", "Radhika Apte"],
    "rating": 8.2,
    "image": "https://placehold.co/300x450?text=Andhadhun",
    "favorite": false
  },
  {
    "id": 16,
    "title": "Drishyam",
    "year": 2015,
    "genre": "Thriller",
    "director": "Nishikant Kamat",
    "cast": ["Ajay Devgn", "Shriya Saran", "Tabu"],
    "rating": 8.2,
    "image": "https://placehold.co/300x450?text=Drishyam",
    "favorite": false
  },
  {
    "id": 17,
    "title": "Chhichhore",
    "year": 2019,
    "genre": "Comedy",
    "director": "Nitesh Tiwari",
    "cast": ["Sushant Singh Rajput", "Shraddha Kapoor", "Varun Sharma"],
    "rating": 8.3,
    "image": "https://placehold.co/300x450?text=Chhichhore",
    "favorite": false
  },
  {
    "id": 18,
    "title": "Uri: The Surgical Strike",
    "year": 2019,
    "genre": "Action",
    "director": "Aditya Dhar",
    "cast": ["Vicky Kaushal", "Yami Gautam", "Paresh Rawal"],
    "rating": 8.2,
    "image": "https://placehold.co/300x450?text=Uri",
    "favorite": false
  },
  {
    "id": 19,
    "title": "Barfi!",
    "year": 2012,
    "genre": "Romance",
    "director": "Anurag Basu",
    "cast": ["Ranbir Kapoor", "Priyanka Chopra", "Ileana D'Cruz"],
    "rating": 8.1,
    "image": "https://placehold.co/300x450?text=Barfi",
    "favorite": false
  },
  {
    "id": 20,
    "title": "Swades",
    "year": 2004,
    "genre": "Drama",
    "director": "Ashutosh Gowariker",
    "cast": ["Shah Rukh Khan", "Gayatri Joshi", "Kishori Ballal"],
    "rating": 8.2,
    "image": "https://placehold.co/300x450?text=Swades",
    "favorite": false
  },
  {
    "id": 21,
    "title": "PK",
    "year": 2014,
    "genre": "Comedy",
    "director": "Rajkumar Hirani",
    "cast": ["Aamir Khan", "Anushka Sharma", "Sushant Singh Rajput"],
    "rating": 8.1,
    "image": "https://placehold.co/300x450?text=PK",
    "favorite": false
  },
  {
    "id": 22,
    "title": "Gully Boy",
    "year": 2019,
    "genre": "Drama",
    "director": "Zoya Akhtar",
    "cast": ["Ranveer Singh", "Alia Bhatt", "Siddhant Chaturvedi"],
    "rating": 7.9,
    "image": "https://placehold.co/300x450?text=Gully+Boy",
    "favorite": false
  },
  {
    "id": 23,
    "title": "Kahaani",
    "year": 2012,
    "genre": "Thriller",
    "director": "Sujoy Ghosh",
    "cast": ["Vidya Balan", "Parambrata Chatterjee", "Nawazuddin Siddiqui"],
    "rating": 8.1,
    "image": "https://placehold.co/300x450?text=Kahaani",
    "favorite": false
  },
  {
    "id": 24,
    "title": "Bajrangi Bhaijaan",
    "year": 2015,
    "genre": "Drama",
    "director": "Kabir Khan",
    "cast": ["Salman Khan", "Harshaali Malhotra", "Kareena Kapoor"],
    "rating": 8.0,
    "image": "https://placehold.co/300x450?text=Bajrangi",
    "favorite": false
  },
  {
    "id": 25,
    "title": "Stree",
    "year": 2018,
    "genre": "Horror",
    "director": "Amar Kaushik",
    "cast": ["Rajkummar Rao", "Shraddha Kapoor", "Pankaj Tripathi"],
    "rating": 7.5,
    "image": "https://placehold.co/300x450?text=Stree",
    "favorite": false
  },
  {
    "id": 26,
    "title": "Padmaavat",
    "year": 2018,
    "genre": "Historical",
    "director": "Sanjay Leela Bhansali",
    "cast": ["Deepika Padukone", "Ranveer Singh", "Shahid Kapoor"],
    "rating": 7.1,
    "image": "https://placehold.co/300x450?text=Padmaavat",
    "favorite": false
  },
  {
    "id": 27,
    "title": "Rockstar",
    "year": 2011,
    "genre": "Romance",
    "director": "Imtiaz Ali",
    "cast": ["Ranbir Kapoor", "Nargis Fakhri", "Shammi Kapoor"],
    "rating": 7.7,
    "image": "https://placehold.co/300x450?text=Rockstar",
    "favorite": false
  },
  {
    "id": 28,
    "title": "Bhaag Milkha Bhaag",
    "year": 2013,
    "genre": "Biography",
    "director": "Rakeysh Omprakash Mehra",
    "cast": ["Farhan Akhtar", "Sonam Kapoor", "Divya Dutta"],
    "rating": 8.2,
    "image": "https://placehold.co/300x450?text=Milkha",
    "favorite": false
  },
  {
    "id": 29,
    "title": "Badhaai Ho",
    "year": 2018,
    "genre": "Comedy",
    "director": "Amit Ravindernath Sharma",
    "cast": ["Ayushmann Khurrana", "Neena Gupta", "Gajraj Rao"],
    "rating": 7.9,
    "image": "https://placehold.co/300x450?text=Badhaai+Ho",
    "favorite": false
  },
  {
    "id": 30,
    "title": "Jab We Met",
    "year": 2007,
    "genre": "Romance",
    "director": "Imtiaz Ali",
    "cast": ["Shahid Kapoor", "Kareena Kapoor"],
    "rating": 7.9,
    "image": "https://placehold.co/300x450?text=Jab+We+Met",
    "favorite": false
  }
];

export default bollywoodMoviesDB;
