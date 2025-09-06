import { NavLink } from "react-router-dom";

const Card = ({
  book,
  buttonWorkById,
  style,
  buttonWorkObject,
  itemNumber,
  imagestyle,
}) => {
  const data = [
    { name: "Title", value: `📒${book?.title}` },
    { name: "Author", value: `🧔${book?.author}` },
    { name: "Rate", value: `💰${book?.rate}` },
    { name: "Description", value: `📔${book?.description}` },
    { name: "Year", value: ` 📅${book?.year}` },
    { name: "Long Description", value: `📖${book.longdescription}` },
  ];
  return (
    <div
      key={book.id}
      className={`${style && style}
           "bg-white shadow-md rounded-2xl p-6 flex justify-between items-center"
      `}
    >
      <NavLink
        to={`/books/${book.id}`}
        className={`${style ? style : "flex items-center gap-2 "}`}
      >
        <img
          className={`${imagestyle ? imagestyle : "h-20 w-24 bg-black"}`}
          src={book?.imageurl}
          alt=""
        />
        <div name="content">
          {data.slice(0, itemNumber).map((contentItem, index) => (
            <div key={index}>
              <p
                className={`text-gray-700 ${
                  imagestyle &&
                  contentItem.name == "Title" &&
                  "text-5xl font-semibold py-2"
                } text-lg`}
                name={contentItem.name}
              >
                {contentItem.value}
              </p>
            </div>
          ))}
        </div>
      </NavLink>

      {buttonWorkObject && (
        <button
          className="btn-primary mt-3"
          onClick={() => buttonWorkObject(book)}
        >
          Add to Cart
        </button>
      )}

      {buttonWorkById && (
        <div className="flex items-center">
          <button
            onClick={() => buttonWorkById(book.id)}
            className="px-4 py-2 btn-primary text-white rounded-lg transition"
          >
            Remove
          </button>
        </div>
      )}
    </div>
  );
};

export default Card;
