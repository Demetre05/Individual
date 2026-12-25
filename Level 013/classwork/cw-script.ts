// 1) შექმენი ობიექტი  სახელად Student რომელსაც ექნება სახელი ასაკი და isActive key-ები, შექმენი ინტერფეისი და მიანიჭე შესაბამისი ტიპები

interface IStudent {
  name: string;
  age: number;
  isActive: boolean;
}

const Student: IStudent = {
  name: "Demetre",
  age: 16,
  isActive: true,
};

// 2) შექმენი Product ობიექტი, რომელსაც ექნება: id, title, price, inStock, category, შექმენი interface და დაუწერე ტიპები

interface Iproduct {
  id: number;
  title: string;
  price: number;
  inStock: boolean;
  category: string;
}

const Product: Iproduct = {
  id: 5,
  title: "banana",
  price: 3,
  inStock: true,
  category: "fruits",
};

// 3) შექმენი Person ობიექტი, რომელსაც ექნება:
// name –
// age –
// address – nested object:
// city –
// street –
// houseNumber –
// შექმენი Iperson interface:

const person: {
  name: string;
  age: number;
  address: { city: string; street: string; houseNumber: number };
} = {
  name: "Demetre",
  age: 16,
  address: {
    city: "Tbilisi",
    street: "Gldani-Nadzaladevi",
    houseNumber: 53,
  },
};

// 4) შექმენი ობიექტების მასივი სახელად Student რომელსაც ექნება: id, name, age, grade, მასივში გქონდეს ორი ობიექტი შეტანილი, დაუწერე შესაბამისი ტიპები

interface Istudent {
  id: number;
  name: string;
  age: number;
  grade: number;
}

type Tstudent = Istudent[];

const student: Tstudent = [
  {
    id: 1,
    name: "Demetre",
    age: 16,
    grade: 10,
  },
  {
    id: 2,
    name: "Nika",
    age: 21,
    grade: 10,
  },
];
