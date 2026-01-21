// Câu 1 - Khai báo constructor function Product
function Product(id, name, price, quantity, category, isAvailable) {
  this.id = id;
  this.name = name;
  this.price = price;
  this.quantity = quantity;
  this.category = category;
  this.isAvailable = isAvailable;
}

// Câu 2 - Khởi tạo mảng products (ít nhất 6 sản phẩm, ít nhất 2 danh mục)
const products = [
  new Product(1, 'Smartphone X', 18000000, 10, 'Electronics', true),
  new Product(2, 'Laptop Pro', 35000000, 5, 'Electronics', true),
  new Product(3, 'Wireless Headphones', 2500000, 0, 'Accessories', false),
  new Product(4, 'Charging Cable', 200000, 30, 'Accessories', true),
  new Product(5, 'Coffee Maker', 1500000, 3, 'Home Appliances', true),
  new Product(6, 'Gaming Monitor', 12000000, 2, 'Electronics', false),
];

// Câu 3 - Tạo mảng mới chỉ chứa name và price của mỗi sản phẩm
const nameAndPrice = products.map((product) => ({
  name: product.name,
  price: product.price,
}));
console.log('Câu 3 - Mảng name và price:', nameAndPrice);

// Câu 4 - Lọc các sản phẩm còn hàng trong kho (quantity > 0)
const inStockProducts = products.filter((product) => product.quantity > 0);
console.log('Câu 4 - Sản phẩm còn hàng:', inStockProducts);

// Câu 5 - Kiểm tra có ít nhất một sản phẩm có giá trên 30.000.000 hay không
const hasPriceOver30M = products.some((product) => product.price > 30000000);
console.log('Câu 5 - Có sản phẩm giá > 30.000.000:', hasPriceOver30M);

// Câu 6 - Kiểm tra xem tất cả sản phẩm thuộc danh mục "Accessories" có đang được bán hay không
const accessories = products.filter((product) => product.category === 'Accessories');
const allAccessoriesAvailable = accessories.length > 0 && accessories.every((p) => p.isAvailable === true);
console.log('Câu 6 - Tất cả Accessories đang được bán:', allAccessoriesAvailable);

// Câu 7 - Tính tổng giá trị kho hàng (giá trị kho = price × quantity)
const totalInventoryValue = products.reduce((accumulator, product) => {
  return accumulator + product.price * product.quantity;
}, 0);
console.log('Câu 7 - Tổng giá trị kho hàng:', totalInventoryValue);

// Câu 8 - Dùng for...of duyệt mảng products và in ra: Tên sản phẩm - Danh mục - Trạng thái
console.log('Câu 8 - Danh sách sản phẩm (Tên - Danh mục - Trạng thái):');
for (const product of products) {
  const statusText = product.isAvailable ? 'Đang bán' : 'Ngưng bán';
  console.log(`${product.name} - ${product.category} - ${statusText}`);
}

// Câu 9 - Dùng for...in để in ra tên thuộc tính và giá trị tương ứng của mỗi sản phẩm
console.log('Câu 9 - Thuộc tính và giá trị của từng sản phẩm:');
for (let i = 0; i < products.length; i++) {
  const product = products[i];
  console.log(`-- Product id=${product.id} --`);
  for (const key in product) {
    if (Object.prototype.hasOwnProperty.call(product, key)) {
      console.log(`${key}: ${product[key]}`);
    }
  }
}

// Câu 10 - Lấy danh sách tên các sản phẩm đang bán và còn hàng
const sellingAndInStockNames = products
  .filter((product) => product.isAvailable === true && product.quantity > 0)
  .map((product) => product.name);
console.log('Câu 10 - Tên sản phẩm đang bán và còn hàng:', sellingAndInStockNames);

