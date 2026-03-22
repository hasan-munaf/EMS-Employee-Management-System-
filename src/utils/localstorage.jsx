const employee = [
  {
    id: 1,
    email: "employee1@example.com",
    password: "123",
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Update Website",
        taskDescription: "Update homepage UI components",
        taskDate: "2026-03-11",
        category: "Development"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Fix Login Bug",
        taskDescription: "Resolve authentication error",
        taskDate: "2026-03-08",
        category: "Bug Fix"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Deploy API",
        taskDescription: "Deploy backend API to server",
        taskDate: "2026-03-09",
        category: "Deployment"
      }
    ]
  },
  {
    id: 2,
    email: "employee2@example.com",
    password: "123",
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Design Dashboard",
        taskDescription: "Create dashboard UI wireframe",
        taskDate: "2026-03-12",
        category: "Design"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Optimize Images",
        taskDescription: "Compress website images",
        taskDate: "2026-03-10",
        category: "Optimization"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Test Mobile Layout",
        taskDescription: "Check responsiveness on devices",
        taskDate: "2026-03-09",
        category: "Testing"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Create Icons",
        taskDescription: "Design icons for navigation menu",
        taskDate: "2026-03-13",
        category: "Design"
      }
    ]
  },
  {
    id: 3,
    email: "employee3@example.com",
    password: "123",
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Write API Docs",
        taskDescription: "Document backend API endpoints",
        taskDate: "2026-03-11",
        category: "Documentation"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Database Backup",
        taskDescription: "Backup production database",
        taskDate: "2026-03-08",
        category: "Database"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Refactor Code",
        taskDescription: "Improve code readability",
        taskDate: "2026-03-14",
        category: "Development"
      }
    ]
  },
  {
    id: 4,
    email: "employee4@example.com",
    password: "123",
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Create Test Cases",
        taskDescription: "Write unit test cases",
        taskDate: "2026-03-11",
        category: "Testing"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Fix CSS Issues",
        taskDescription: "Resolve layout bugs",
        taskDate: "2026-03-07",
        category: "Bug Fix"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Server Monitoring",
        taskDescription: "Check server performance logs",
        taskDate: "2026-03-09",
        category: "DevOps"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Add Animations",
        taskDescription: "Implement UI animations",
        taskDate: "2026-03-13",
        category: "Frontend"
      }
    ]
  },
  {
    id: 5,
    email: "employee5@example.com",
    password: "123",
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "SEO Optimization",
        taskDescription: "Improve website SEO score",
        taskDate: "2026-03-12",
        category: "Marketing"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Content Update",
        taskDescription: "Update blog content",
        taskDate: "2026-03-06",
        category: "Content"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Keyword Research",
        taskDescription: "Find trending keywords",
        taskDate: "2026-03-14",
        category: "Marketing"
      }
    ]
  }
];



    
    const admin=[
        
        {
             "id": 1,
             "email": "admin@example.com",
             "password": "123"
           }
         
    ]


// here now i need to properly set the data and then get the data into the local storage when required.

// creating a function for setting the data into the local storage.

export const setLocalStorage=()=>{
  localStorage.setItem('employee',JSON.stringify(employee)) // here if i directly pass the employee without converting it to the string in local storage it will show objects rather than information hence we use a method JSON.stringify()
  localStorage.setItem('admin',JSON.stringify(admin))
}

export const getLocalStorage=()=>{
  const employee = JSON.parse(localStorage.getItem('employee'))
  const admin = JSON.parse(localStorage.getItem('admin'))
  // console.log(employee,admin); // to enhance the visibility of data ceertainly for this case array is a prefered medium to dasplay the data.
 return{employee,admin}// returns the value while performing the rendering of the code.
}
