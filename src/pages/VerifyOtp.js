import { useState, useEffect, useRef } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";

function VerifyOtp() {
  const location = useLocation();
  const navigate = useNavigate();
  const email = location.state?.email;

  const [otp, setOtp] = useState(new Array(6).fill(""));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const inputRefs = useRef([]);

  useEffect(() => {
    if (!email) {
      navigate("/");
    }
  }, [email, navigate]);

  // دالة التعامل مع الكتابة داخل المربعات
  const handleChange = (element, index) => {
    const value = element.value.replace(/[^0-9]/g, ""); // قبول الأرقام فقط
    if (!value) return;

    const newOtp = [...otp];
    newOtp[index] = value.substring(value.length - 1); // أخذ آخر رقم تم إدخاله فقط
    setOtp(newOtp);

    // الانتقال التلقائي للمربع التالي
    if (index < 5 && element.value) {
      inputRefs.current[index + 1].focus();
    }
  };

  // دالة التعامل مع زر الحذف (Backspace) للرجوع للمربع السابق
  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      const newOtp = [...otp];

      if (!otp[index] && index > 0) {
        // إذا كان المربع الحالي فارغاً، احذف من السابق وانتقل إليه
        newOtp[index - 1] = "";
        setOtp(newOtp);
        inputRefs.current[index - 1].focus();
      } else {
        // إذا كان يحتوي على رقم، احذفه فقط
        newOtp[index] = "";
        setOtp(newOtp);
      }
    }
  };

  // دالة لصق الكود بالكامل (Paste)
  const handlePaste = (e) => {
    const data = e.clipboardData.getData("text").trim();
    if (data.length === 6 && /^\d+$/.test(data)) {
      const pasteData = data.split("");
      setOtp(pasteData);
      inputRefs.current[5].focus();
    }
    e.preventDefault();
  };

  const verifyOtp = async () => {
    const otpString = otp.join(""); // تجميع المربعات في نص واحد

    if (otpString.length < 6) {
      setError("Please enter all 6 digits");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await axios.post("http://127.0.0.1:8000/api/verify-otp", {
        email,
        otp: otpString,
      });

      alert(response.data.message);
    } catch (error) {
      setError(error.response?.data?.message || "Invalid OTP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Verify OTP</h1>
        <p style={styles.subtitle}>Verification code sent to:</p>
        <p style={styles.email}>{email}</p>

        {/* حاوية المربعات الستة */}
        <div style={styles.otpContainer} onPaste={handlePaste}>
          {otp.map((data, index) => (
            <input
              key={index}
              type="text"
              maxLength={1}
              value={data}
              ref={(el) => (inputRefs.current[index] = el)}
              onChange={(e) => handleChange(e.target, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              style={styles.inputBox}
            />
          ))}
        </div>

        {error && <p style={styles.error}>{error}</p>}

        <button onClick={verifyOtp} disabled={loading} style={styles.button}>
          {loading ? "Verifying..." : "Verify OTP"}
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f8f9fa",
    fontFamily: "system-ui, sans-serif",
  },
  card: {
    width: "400px",
    background: "white",
    padding: "40px 30px",
    borderRadius: "16px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
    display: "flex",
    flexDirection: "column",
    gap: "20px",
    textAlign: "center",
  },
  title: {
    margin: 0,
    fontSize: "24px",
    fontWeight: "700",
    color: "#1a1a1a",
  },
  subtitle: {
    color: "#6c757d",
    fontSize: "14px",
    margin: 0,
  },
  email: {
    fontWeight: "600",
    color: "#495057",
    margin: "-10px 0 10px 0",
    fontSize: "15px",
  },
  otpContainer: {
    display: "flex",
    justifyContent: "space-between",
    gap: "10px",
    margin: "10px 0",
    direction: "ltr", // لضمان ترتيب المربعات من اليسار لليمين للأرقام دائماً
  },
  inputBox: {
    width: "45px",
    height: "50px",
    borderRadius: "10px",
    border: "2px solid #dee2e6",
    fontSize: "20px",
    fontWeight: "bold",
    textAlign: "center",
    outline: "none",
    transition: "all 0.2s ease",
    background: "#f8f9fa",
  },
  button: {
    padding: "14px",
    border: "none",
    borderRadius: "10px",
    background: "#000000",
    color: "white",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "600",
    transition: "background 0.2s ease",
    marginTop: "10px",
  },
  error: {
    color: "#dc3545",
    fontSize: "14px",
    margin: 0,
    fontWeight: "500",
  },
};

export default VerifyOtp;
