// problem 1
const filterEvenNumbers = (array: number[]): Array<number> => {
  let newArray: number[] = [];
  for (let i = 0; i < array.length; i++) {
    const num = array[i];
    if (typeof num === "number" && num % 2 === 0) {
      newArray.push(num);
    }
  }
  return newArray;
};

// problem 2
const reverseString = (input: string): string => {
  const reversString = input.split("").reverse().join("");

  return reversString;
};

// problem 3
type StringOrNumber = string | number;

const checkType = (input: StringOrNumber) => {
  if (typeof input === "string") {
    return "String";
  }
  if (typeof input === "number") {
    return "Number";
  }
};

// problem 4
const getProperty = <X>(object: X, key: keyof X) => {
  return object[key];
};

// problem 5
interface Book {
  title: string;
  author: string;
  publishedYear: number;
}

const toggleReadStatus = (book: Book) => {
  return {
    ...book,
    isRead: true,
  };
};

// problem 6
class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
}

class Student extends Person {
  grade: string;

  constructor(name: string, age: number, grade: string) {
    super(name, age);
    this.grade = grade;
  }

  getDetails() {
    return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
  }
}

// problem 7
type NumberOfArray = Array<number>;
const getIntersection = (arr1: NumberOfArray, arr2: NumberOfArray) => {
  const newArray: Array<number> = [];
  for (const num of arr2) {
    if (arr1.includes(num)) {
      newArray.push(num);
    }
  }
  return newArray;
};

