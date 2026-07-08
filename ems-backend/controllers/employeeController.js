const Employee=require("../model/employeeSchema");


// GET ALL EMPLOYEES

const getAllEmployees = async (req, res) => {
  try {
    const employees = await Employee.find();
    res.status(200).json(employees);
  } catch (error) {
    res.status(503).json({
      message: "Database unavailable",
      error: error.message
    });
  }
};


// GET SINGLE EMPLOYEE

const getEmployeeById = async (req, res) => {
  try {
    const id = req.params.id;

    const employee = await Employee.findById(id);

    if (!employee) {
      return res.status(404).json({
        message: "Employee Not Found"
      });
    }

    res.status(200).json(employee);
  } catch (error) {
    res.status(503).json({
      message: "Database unavailable",
      error: error.message
    });
  }
};


// ADD EMPLOYEE


const addEmployee = async (req, res) => {
  try {
    const { name, department, salary } = req.body;

    const newEmployee = await new Employee({
      name,
      department,
      salary
    });

    await newEmployee.save();

    res.status(201).json({
      message: "Employee Added Successfully",
      employee: newEmployee
    });
  } catch (error) {
    res.status(503).json({
      message: "Database unavailable",
      error: error.message
    });
  }
};


// UPDATE EMPLOYEE

const updateEmployee = async (req, res) => {
  try {
    const id = req.params.id;

    const employee = await Employee.findById(id);

    if (!employee) {
      return res.status(404).json({
        message: "Employee Not Found"
      });
    }

    employee.name = req.body.name || employee.name;
    employee.department = req.body.department || employee.department;
    employee.salary = req.body.salary || employee.salary;

    await employee.save();

    res.status(200).json({
      message: "Employee Updated Successfully",
      employee
    });
  } catch (error) {
    res.status(503).json({
      message: "Database unavailable",
      error: error.message
    });
  }
};


// DELETE EMPLOYEE

const deleteEmployee = async (req, res) => {
  try {
    const id = req.params.id;

    const index = await Employee.findById(id);

    if (index === -1) {
      return res.status(404).json({
        message: "Employee Not Found"
      });
    }

    await Employee.findByIdAndDelete(id);
    res.status(200).json({
      message: "Employee Deleted Successfully"
    });
  } catch (error) {
    res.status(503).json({
      message: "Database unavailable",
      error: error.message
    });
  }
};


module.exports = {
  getAllEmployees,
  getEmployeeById,
  addEmployee,
  updateEmployee,
  deleteEmployee
};