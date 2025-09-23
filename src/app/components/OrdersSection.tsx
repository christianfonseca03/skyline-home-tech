import OrdersByUser from "./OrdersByUser";

interface OrdersSectionProps {
  title?: string;
}

export default function OrdersSection({ title = "My Orders" }: OrdersSectionProps) {
  return (
    <div className="bg-bgBlue-300 p-6 rounded-lg shadow-md w-full">
      <h2 className="text-xl font-bold mb-4 flex items-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
        {title}
      </h2>
      <OrdersByUser />
    </div>
  );
}