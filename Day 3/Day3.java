/* Create Student and Employee classes.
 Add properties and methods.
 Demonstrate constructors, inheritance, and encapsulation.*/

class Person{
    private String name;
    private int age;

    Person(String name, int age) {
        this.name = name;
        this.age = age;
    }

    public String getName() {
        return name;
    }

    public void setname(String name){
        this.name = name;
    }
    
    public int getAge() {
        return age;
    }

    public void setAge(int age) {
        this.age = age;
    }

    void displayPerson() {
        System.out.println("Name: "+ name);
        System.out.println("Age: "+ age);
    }
}

class Student extends Person{
    private int rollNo;
    private double marks;

    Student(String name, int age , int rollNo, double marks) {
        super(name, age);
        this.rollNo = rollNo;
        this.marks = marks;
    }
    void displayStudent() {
        displayPerson();
        System.out.println("Roll Number: "+ rollNo);
        System.out.println("Marks: "+marks);
    }
}

class Employee extends Person {
    private int employeeId;
    private double salary;

    Employee(String name, int age, int employeeId, double salary) {
        super(name, age);
        this.employeeId = employeeId;
        this.salary = salary;
    }
    void displayEmployee() {
        displayPerson();
        System.out.println("Employee ID: "+ employeeId);
        System.out.println("Salary: "+ salary);
    }
}
public class Day3 {
    public static void main(String args[]){
        Student s1 = new Student("Gaurav", 23, 101, 91.33);
        System.out.println("----Student Details----");
        s1.displayStudent();

        Employee e1 = new Employee("Rahul", 25, 501, 30000);
        System.out.println("----Employee Details----");
        e1.displayEmployee();
    }
}
