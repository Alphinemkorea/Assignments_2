class Student {
  constructor(name, grade) {
    this.name = name;
    this.grade = grade;
  }

  checkResult() {
    if (this.grade >= 50) {
      console.log(`${this.name} passed`);
    } else {
      console.log(`${this.name} failed`);
    }
  }
}

let student1 = new Student("Alice", 65);
student1.checkResult();