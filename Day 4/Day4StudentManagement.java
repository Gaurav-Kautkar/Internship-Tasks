/*Store and process student or employee records.
 Search for a record by ID or name.
 Sort records by name or marks.
 Handle invalid input using exception handling.
 Practice working with ArrayList and HashMap. */

import java.util.ArrayList;
import java.util.HashMap;
import java.util.Scanner;

class Student {
    int id;
    String name;
    double marks;

    Student(int id, String name, double marks) {
        this.id = id;
        this.name = name;
        this.marks = marks;
    }

    void display() {
        System.out.println(
            "ID: " + id +
            ", Name: " + name +
            ", Marks: " + marks
        );
    }
}

public class Day4StudentManagement {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        ArrayList<Student> students = new ArrayList<>();
        HashMap<Integer, Student> studentMap = new HashMap<>();

        while (true) {

            System.out.println("\n===== Student Management System =====");
            System.out.println("1. Add Student");
            System.out.println("2. Display Students");
            System.out.println("3. Search by ID");
            System.out.println("4. Search by Name");
            System.out.println("5. Sort by Name");
            System.out.println("6. Sort by Marks");
            System.out.println("7. Exit");

            try {
                System.out.print("Enter your choice: ");
                int choice = sc.nextInt();
                sc.nextLine();

                switch (choice) {

                    case 1:
                        System.out.print("Enter Student ID: ");
                        int id = sc.nextInt();
                        sc.nextLine();

                        System.out.print("Enter Student Name: ");
                        String name = sc.nextLine();

                        System.out.print("Enter Marks: ");
                        double marks = sc.nextDouble();

                        Student student = new Student(id, name, marks);

                        students.add(student);
                        studentMap.put(id, student);

                        System.out.println("Student added successfully!");
                        break;

                    case 2:
                        if (students.isEmpty()) {
                            System.out.println("No students found.");
                        } else {
                            System.out.println("\n--- Student Records ---");

                            for (Student s : students) {
                                s.display();
                            }
                        }
                        break;

                    case 3:
                        System.out.print("Enter Student ID: ");
                        int searchId = sc.nextInt();

                        Student foundStudent = studentMap.get(searchId);

                        if (foundStudent != null) {
                            foundStudent.display();
                        } else {
                            System.out.println("Student not found.");
                        }
                        break;

                    case 4:
                        System.out.print("Enter Student Name: ");
                        String searchName = sc.nextLine();

                        boolean found = false;

                        for (Student s : students) {
                            if (s.name.equalsIgnoreCase(searchName)) {
                                s.display();
                                found = true;
                            }
                        }

                        if (!found) {
                            System.out.println("Student not found.");
                        }
                        break;

                    case 5:
                        students.sort(
                            (s1, s2) ->
                            s1.name.compareToIgnoreCase(s2.name)
                        );

                        System.out.println("Students sorted by name.");

                        for (Student s : students) {
                            s.display();
                        }
                        break;

                    case 6:
                        students.sort(
                            (s1, s2) ->
                            Double.compare(s2.marks, s1.marks)
                        );

                        System.out.println("Students sorted by marks.");

                        for (Student s : students) {
                            s.display();
                        }
                        break;

                    case 7:
                        System.out.println("Thank you!");
                        sc.close();
                        return;

                    default:
                        System.out.println("Invalid choice!");
                }

            } catch (Exception e) {

                System.out.println("Invalid input! Please enter correct data.");
                sc.nextLine();
            }
        }
    }
}
