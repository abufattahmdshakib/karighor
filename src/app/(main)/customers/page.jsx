import CustomersList from "./components/CustomersList";

export const metadata = {
  title: "Customers Log",
  description: "View stylist customer logs, visits frequency counts and ratings reviews",
};

export default function CustomersPage() {
  return <CustomersList />;
}
