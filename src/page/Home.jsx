import { useState } from "react";
import { saveAs } from "file-saver";
import { FaCopy } from "react-icons/fa";
import { BsQrCode } from "react-icons/bs";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Modal } from "react-bootstrap";
import api from "../api/api";

const Home = () => {
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [error, setError] = useState(false);
  const [qrCode, setQrCode] = useState("");
  const [showModal, setShowModal] = useState(false)

  const handleSubmit = async () => {

    try {

      const pattern = new RegExp(
        "^(https?:\\/\\/)?([a-zA-Z0-9-]+\\.)+[a-zA-Z]{2,}(\\/.*)?$"
      );

      if (!pattern.test(url)) {
        setError(true);
        return;
      }

      const response = await api.post("/shorten", {
        longUrl: url,
      });

      if (response.status == 201) {

        setShortUrl(response.data.shortUrl);
        setQrCode(response.data.qrCode);

      } else {

        console.error("Repsonse error :", response);
        throw new Error("Invalid response status");
      }

    } catch (error) {
      console.error("Error in handleSubmit method:", error);
    }
  };

  const handleChange = (e) => {
    setUrl(e.target.value);
    setError(false);
  };

  const handleDownload = () => {
    saveAs(qrCode, "qrcode.png");
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shortUrl);
    toast.success("Copied to clipboard", {
      position: "top-center",
      autoClose: 2000,
    });
  };

  return (
    <div className="d-flex align-items-center justify-content-center vh-100">
      <div
        className="pt-5 d-flex flex-column align-items-center justify-content-center"
        style={{
          maxWidth: "350px",
          width: "350px",
        }}
      >
        <h2 className="mb-5 text-center text-white">URL Shortener</h2>
        <div className="row justify-content-center">
          <div className="col-lg-12">
            <div className="input-group">
              <input
                className={`form-control ${error ? "border-danger border-3" : ""
                  }`}
                type="text"
                value={url}
                onChange={handleChange}
                placeholder="Enter URL ..."
              />
              <button className="btn btn-primary" onClick={handleSubmit}>
                Shorten
              </button>
            </div>
            {error && (
              <p className="text-danger fw-semibold mt-3">
                Please enter valid url
              </p>
            )}

            {shortUrl && (
              <div className="d-flex align-items-center justify-content-between bg-white p-2 rounded shadow-sm mt-3">
                <span className="">
                  <a href={shortUrl} target="_blank">
                    {shortUrl}
                  </a>
                </span>

                <button
                  className="btn btn-light btn-sm mx-2"
                  onClick={copyToClipboard}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <FaCopy />
                </button>

                <ToastContainer />

                <button
                  className="btn btn-light btn-sm mx-2"
                  onClick={() => setShowModal(true)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <BsQrCode />
                </button>
              </div>
            )}
          </div>

          <Modal show={showModal} onHide={() => setShowModal(false)} centered>
            <Modal.Header closeButton>
              <Modal.Title>QR Code</Modal.Title>
            </Modal.Header>
            <Modal.Body className="text-center">
              <img
                src={qrCode}
                alt="qr-code"
                style={{ width: "200px", height: "200px" }}
              />
            </Modal.Body>
            <Modal.Footer>
              <button className="btn btn-primary" onClick={handleDownload}>Download</button>
            </Modal.Footer>
          </Modal>
        </div>
      </div>
    </div>
  );
};

export default Home;
