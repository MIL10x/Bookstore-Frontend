import { useEffect, useRef, useState, useMemo } from "react";
import { getusername } from "../utils/common";
import { apiService } from "../Api/Mongodb/Apiservice";
import { Clouddataconvertor } from "../lib/Cloudataconvertor";
import usetitle from "../hooks/usetitle";

const Editprofile = () => {
  usetitle("Book_Store application - Editprofile page ");
  const [userdata, setuserdata] = useState();
  const [imageurl, setimageurl] = useState();
  const [email, setemail] = useState();
  const [editinput, setEditInput] = useState(false);

  const [loading, setLoading] = useState(false);
  const mailref = useRef();

  const load = async () => {
    const usname = getusername();
    setLoading(true);
    const data = await apiService(`/${usname}`, { method: "get" });
    setuserdata(data.data);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  console.log(userdata);

  const handlePhotoChange = async (event) => {
    setLoading(true);
    const file = event.target.files[0];

    try {
      const url = await Clouddataconvertor(file);

      setimageurl(url);
      console.log("Uploaded:", url);
    } catch (err) {
      console.error("Upload failed", err);
      alert("Image upload failed");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    const id = userdata?._id;
    setLoading(true);
    const mailid = email ? email : userdata?.mailid;
    setemail(mailid);
    await apiService(`/${id}`, {
      method: "put",
      data: {
        mailid,
        ProfilePhoto: imageurl,
      },
    });
    setLoading(false);
  };

  const handeleditchange = (e) => {
    e.preventDefault();
    setEditInput(() => !editinput);
  };

  const handlemailchange = () => {
    const maildata = mailref.current?.value
      ? mailref.current?.value
      : userdata?.mailid;
    setemail(maildata);
    setEditInput(false);
  };

  const handlecheck = () => {
    console.log(working);
  };
  return (
    <div>
      {loading ? (
        <p>loading</p>
      ) : (
        <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-2xl shadow-lg">
          <h2 className="text-2xl font-bold mb-4 text-center">Edit Profile</h2>

          <div className="flex flex-col gap-4">
            <div className="flex flex-col items-center">
              <img
                src={
                  userdata?.ProfilePhoto || imageurl
                    ? imageurl
                      ? imageurl
                      : userdata?.ProfilePhoto
                    : "https://res.cloudinary.com/dl3lloezx/image/upload/v1756457001/htw6oruychfgddg8yxr4.png"
                }
                alt="Profile"
                className="w-24 h-24 rounded-full object-cover mb-2 border"
              />
              <label className="cursor-pointer text-blue-600 hover:underline">
                Change Photo
                {loading ? (
                  <p>Loading...</p>
                ) : (
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handlePhotoChange}
                  />
                )}
              </label>
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 font-medium mb-1">
                Email
              </label>
              {editinput ? (
                <div className="flex gap-2 items-center">
                  <input
                    type="text"
                    ref={mailref}
                    defaultValue={
                      email || userdata?.mailid
                        ? email
                          ? email
                          : userdata?.mailid
                        : "No mail ID"
                    }
                    className="border border-gray-400 rounded-lg p-2 w-full"
                  />
                  <button
                    onClick={handlemailchange}
                    className="text-blue-600 hover:underline"
                  >
                    changemail
                  </button>
                  <button
                    onClick={handeleditchange}
                    className="text-red-600 hover:underline"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <div className="flex justify-between items-center">
                  <p>
                    {email || userdata?.mailid
                      ? email
                        ? email
                        : userdata?.mailid
                      : "No mail ID"}
                  </p>
                  <button
                    onClick={handeleditchange}
                    className="text-blue-600 hover:underline"
                  >
                    Edit
                  </button>
                </div>
              )}
            </div>
            <button
              onClick={() => handleSubmit()}
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Save Changes
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Editprofile;
