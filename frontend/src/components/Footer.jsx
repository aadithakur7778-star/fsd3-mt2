// Update these two values with your exact Roll Number and Full Name
export const STUDENT_ROLL_NUMBER = 'YOUR_ROLL_NUMBER';
export const STUDENT_NAME = 'Aditya Singh';

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="footer-project">
          Campus Facility Complaint Management System
        </p>
        <p className="footer-student">
          <span>
            <strong>Name:</strong> {STUDENT_NAME}
          </span>
          <span className="footer-divider" aria-hidden="true">
            |
          </span>
          <span>
            <strong>Roll Number:</strong> {STUDENT_ROLL_NUMBER}
          </span>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
