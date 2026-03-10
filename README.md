Develop a Resume Builder Web Application using a Frontend Framework (React) with backend integration. The system should allow users to create a dynamic 2–3 page resume, download it as a password-protected PDF, and enforce time-based access control.
________________________________________
1. Resume Builder (Frontend)
Create a dynamic resume builder with the required necessary sections need to be mentioned in a resume.
Requirements:
●	Dynamic form fields (Add / Remove entries)

●	Resume preview on screen

●	Resume should format into 2–3 pages

●	Clean and responsive UI

________________________________________
2. Backend Controlled Entry
The backend should control form access.
Time logic:
●	Resume data entry allowed for 20 minutes after deployment

●	After 20 minutes, the form must automatically disable

●	Show message:
 “Resume submission time has expired.”

________________________________________
3. Resume Download
When the resume preview is visible, provide the following options:
●	Download Resume

●	Print Resume

●	Email Resume

________________________________________
4. Password Protected PDF
When downloading the resume:
1.	Generate a PDF file

2.	The PDF must be password protected

3.	Display the password on screen during download

Example:
Resume Password format: UserName-DOB
Use this password to open your resume.
________________________________________
5. Email Feature
User can send the resume to their email.
Email must contain:
●	Password protected PDF attachment

●	Password mentioned in the email body

________________________________________
6. WhatsApp Feature
If a WhatsApp number is provided:
●	Send the password protected resume

●	Resend option must be disabled

________________________________________
7. Backend Admin Panel
Admin should be able to:
●	View resume entries

●	Edit resume details

●	Delete entries
