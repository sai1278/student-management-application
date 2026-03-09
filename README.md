# Student Management System

A full-stack React.js application for managing student records with CRUD operations, form validation, and Excel export functionality.

## Features Implemented

### ✅ Mandatory Features
- **Student Table** - Display students with columns: Name, Email, Age, Actions (Edit/Delete)
- **Add Student Form** - Create new students with complete validation
- **Edit Student** - Pre-filled form data with validation
- **Delete Student** - Confirmation dialog before deletion
- **Simulated Loading State** - Initial data loading animation
- **Excel Export** - Download filtered or full data as `.xlsx` file
- **Search/Filter** - Search students by name or email
- **Form Validation**:
  - All fields are mandatory
  - Email format validation
  - Age range validation (1-120)
  - Real-time error clearing

### 📱 UI/UX Features
- Responsive design (mobile-friendly)
- Modern gradient interface
- Smooth animations and transitions
- Form overlays with close buttons
- Delete confirmation dialog with icons
- Loading spinner animation
- "No results" messages

## Project Structure

```
student-management/
├── src/
│   ├── components/
│   │   ├── StudentTable.jsx       # Main table component
│   │   ├── StudentTable.css
│   │   ├── StudentForm.jsx        # Add/Edit form
│   │   ├── StudentForm.css
│   │   ├── DeleteConfirmation.jsx # Delete confirmation dialog
│   │   └── DeleteConfirmation.css
│   ├── utils/
│   │   └── excelExport.js         # Excel export utility
│   ├── App.jsx                    # Main app component
│   ├── App.css
│   ├── main.jsx                   # React entry point
│   └── index.css                  # Global styles
├── index.html                     # HTML template
├── package.json
├── vite.config.js
└── .gitignore
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Local Setup

1. **Clone/Navigate to the project:**
   ```bash
   cd student-management
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   - Local: `http://localhost:5173`
   - Network: Use the URL shown in terminal

## How to Test Features

### 1. Testing Add Student
1. Click "**+ Add Student**" button
2. Fill in all fields:
   - Name: enter any name
   - Email: enter valid email (e.g., john@example.com)
   - Age: enter a number between 1-120
3. Click "Add Student"
4. New student appears in the table immediately

### 2. Testing Form Validation
1. Click "**+ Add Student**"
2. Try these scenarios:
   - **Leave fields empty** → See "required" errors
   - **Invalid email** → Type "notanemail" → See email error
   - **Invalid age** → Type "150" or "0" → See age error
   - **Fix errors** → Errors clear as you type
3. Submit only when all validations pass

### 3. Testing Edit Student
1. Click "**✏️ Edit**" button on any student row
2. Form opens with pre-filled data
3. Modify any field (validations apply here too)
4. Click "Update Student"
5. Student record updates immediately

### 4. Testing Delete Student
1. Click "**🗑️ Delete**" button on any student row
2. Confirmation dialog appears with:
   - Student name
   - Warning about irreversible action
3. Click "Cancel" → Dialog closes, student stays
4. Click "Yes, Delete" → Student is removed from table

### 5. Testing Search/Filter
1. Type in the search box at the top
2. Search by:
   - **Student name** (e.g., "John")
   - **Email** (e.g., "jane@")
3. Table updates in real-time
4. "**Export to Excel**" button exports only filtered results

### 6. Testing Excel Export
1. Click "📥 **Export to Excel**" button
2. File downloads as `students_YYYY-MM-DD.xlsx`
3. Open in Excel/Sheets - contains 3 columns:
   - Name
   - Email
   - Age
4. Try exporting after filtering to see filtered data in Excel

### 7. Testing Loading State
1. Refresh the page
2. See loading spinner for ~1 second
3. Table appears with sample data
4. (This simulates real backend loading)

### 8. Testing Responsive Design
1. Open DevTools (F12)
2. Toggle device toolbar (Ctrl+Shift+M)
3. Test on mobile/tablet sizes - layout adapts

## Sample Data

The app comes with 3 pre-loaded students:
- John Doe (john@example.com, Age 20)
- Jane Smith (jane@example.com, Age 22)
- Bob Johnson (bob@example.com, Age 21)

Feel free to:
- Edit any of them
- Delete them
- Add new students
- Download data to Excel

## Dependencies

- **React 18.2.0** - UI library
- **Vite 5.0.7** - Build tool
- **XLSX 0.18.5** - Excel file generation

## Build for Production

```bash
npm run build
```

This creates optimized production files in the `dist/` folder.

## Keyboard Shortcuts

- Press `h + Enter` in terminal while dev server runs to see Vite help

## Next Steps (Optional Bonus)

### NestJS Backend Integration
To add the optional backend:

1. Create a separate NestJS project
2. Set up PostgreSQL database
3. Implement REST API endpoints:
   - `GET /api/students` - Fetch all students
   - `POST /api/students` - Create student
   - `PUT /api/students/:id` - Update student
   - `DELETE /api/students/:id` - Delete student
4. Update this frontend to call backend endpoints instead of using local state
5. Deploy both frontend (Vercel) and backend (Railway, Heroku, etc.)

## Deployment

### Deploy to Vercel

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

3. Follow prompts and your app will be live!

### Deploy to Netlify

1. Build the project:
   ```bash
   npm run build
   ```

2. Drag & drop the `dist/` folder to Netlify, or:
   ```bash
   npm install -g netlify-cli
   netlify deploy --prod --dir=dist
   ```

## Troubleshooting

### Port 5173 already in use?
```bash
npm run dev -- --port 3000
```

### Dependencies issues?
```bash
rm -r node_modules package-lock.json
npm install
```

### Old data persisting?
Data is stored in React state (in-memory), so refreshing the page resets to sample data.

## License

This project is open source and available for educational purposes.

---

**Happy coding! 🎓📚**
