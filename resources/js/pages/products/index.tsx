import { usePage } from "@inertiajs/react";

type Product = {
  id: number;
  name: string;
  description: string;
  price: string;
  stock: number;
  image: string;
};

type PageProps = {
  products: {
    data: Product[];
  };
};


export default function Index() {
 
const { products } = usePage<PageProps>().props;


  return (
    <div className="p-4 md:p-8">
      <h1 className="text-2xl font-bold mb-4">Products</h1>

      <div className="overflow-x-auto bg-white shadow rounded-lg">
        <table className="min-w-full text-sm text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3">Image</th>
              <th className="p-3">Name</th>
              <th className="p-3">Price</th>
              <th className="p-3">Stock</th>
              <th className="p-3">Description</th>
            </tr>
          </thead>

          <tbody>
            {products.data.map((product: any) => (
              <tr key={product.id} className="border-b hover:bg-gray-50">
                
                <td className="p-3">
                  <img
                    src={product.image}
                    className="w-12 h-12 rounded object-cover"
                  />
                </td>

                <td className="p-3 font-medium">
                  {product.name}
                </td>

                <td className="p-3">
                  ${product.price}
                </td>

                <td className="p-3">
                  {product.stock}
                </td>

                <td className="p-3 text-gray-600">
                  {product.description}
                </td>

              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}