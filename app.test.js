const test = require('node:test');
const assert = require('node:assert');

const { getStudentInfo, getGrade } = require('./app');

// Test Case 1: Verify student ID
test('Student ID should be correct', () => {
    const student = {
        id: 102,
        name: 'Sara Khan',
        course: 'Computer Science',
        semester: 6
    };

    const result = getStudentInfo(student);

    assert.strictEqual(result.id, 102);
});

// Test Case 2: Verify student name
test('Student name should be correct', () => {
    const student = {
        id: 102,
        name: 'Sara Khan',
        course: 'Computer Science',
        semester: 6
    };

    const result = getStudentInfo(student);

    assert.strictEqual(result.name, 'Sara Khan');
});

// Test Case 3: Verify student course
test('Student course should be correct', () => {
    const student = {
        id: 102,
        name: 'Sara Khan',
        course: 'Software Engineering',
        semester: 6
    };

    const result = getStudentInfo(student);

    assert.strictEqual(result.course, 'Software Engineering');
});

// Test Case 4: Verify student semester
test('Student semester should be correct', () => {
    const student = {
        id: 102,
        name: 'Sara Khan',
        course: 'Computer Science',
        semester: 6
    };

    const result = getStudentInfo(student);

    assert.strictEqual(result.semester, 6);
});

// Test Case 5: Verify grade A
test('getGrade should return A for marks 85', () => {
    assert.strictEqual(getGrade(85), 'A');
});

// Test Case 6: Verify grade B
test('getGrade should return B for marks 75', () => {
    assert.strictEqual(getGrade(75), 'B');
});

// Test Case 7: Verify grade C
test('getGrade should return C for marks 65', () => {
    assert.strictEqual(getGrade(65), 'C');
});

// Test Case 8: Verify grade D
test('getGrade should return D for marks 55', () => {
    assert.strictEqual(getGrade(55), 'D');
});

// Test Case 9: Verify grade F
test('getGrade should return F for marks 40', () => {
    assert.strictEqual(getGrade(40), 'F');
});

// Test Case 10: Verify boundary cases (80 and 79)
test('getGrade boundary values 80 and 79', () => {
    assert.strictEqual(getGrade(80), 'A');
    assert.strictEqual(getGrade(79), 'B');
});