import { useRef, useEffect } from "react";

export default function ProductLanding() {
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const productRef = useRef(null);

  useEffect(() => {
    nameRef.current.focus();
  }, []);

  const handleCapture = (e) => {
    e.preventDefault();

    const fullName = nameRef.current.value;
    const email = emailRef.current.value;
    const productModel = productRef.current.value;

    alert(`Name: ${fullName}\nEmail: ${email}\nProduct: ${productModel}`);
  };

  return (
    <div>
      <h1>Product Landing Page</h1>

      <form onSubmit={handleCapture}>
        <label>Full Name</label>
        <br />
        <input type="text" ref={nameRef} />

        <br /><br />

        <label>Email</label>
        <br />
        <input type="email" ref={emailRef} />

        <br /><br />

        <label>Product Model</label>
        <br />
        <select ref={productRef}>
          <option>Standard</option>
          <option>Pro</option>
          <option>Ultra</option>
        </select>

        <br /><br />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}