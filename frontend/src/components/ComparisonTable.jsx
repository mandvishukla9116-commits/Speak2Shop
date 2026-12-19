function ComparisonTable({ products }) {

  return (

    <div className="overflow-x-auto">

      <table className="w-full bg-white
        border rounded-xl">

        <thead>

          <tr className="border-b">

            <th className="p-4 text-left">
              Feature
            </th>

            {products.map(product => (

              <th
                key={product._id}
                className="p-4"
              >
                {product.name}
              </th>

            ))}

          </tr>

        </thead>


        <tbody>

          <tr className="border-b">

            <td className="p-4 font-semibold">
              Price
            </td>

            {products.map(product => (

              <td key={product._id} className="p-4">
                ₹{product.price}
              </td>

            ))}

          </tr>


          <tr className="border-b">

            <td className="p-4 font-semibold">
              Rating
            </td>

            {products.map(product => (

              <td key={product._id} className="p-4">
                ⭐ {product.rating}
              </td>

            ))}

          </tr>


          <tr>

            <td className="p-4 font-semibold">
              Stock
            </td>

            {products.map(product => (

              <td key={product._id} className="p-4">
                {product.stock}
              </td>

            ))}

          </tr>

        </tbody>

      </table>

    </div>

  );
}

export default ComparisonTable;