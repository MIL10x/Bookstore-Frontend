import axios from "axios";

export const Clouddataconvertor = async (filedata) => {
  const data = new FormData();
  data.append("file", filedata);
  data.append("upload_preset", "BookStoreBook");
  data.append("cloud_name", "dl3lloezx");
  const res = await axios.post(
    `https://api.cloudinary.com/v1_1/dl3lloezx/image/upload`,
    data,
    {
      headers: { "Content-Type": "multipart/form-data" },
    }
  );
  return res.data.secure_url;
};
