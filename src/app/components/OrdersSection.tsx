import OrdersByUser from "./OrdersByUser";

interface OrdersSectionProps {
  title?: string;
}

export default function OrdersSection({ title = "My Orders" }: OrdersSectionProps) {
  return (
    <div className="bg-secondary/30 p-6 rounded-2xl shadow-md w-full border border-secondary/30">
      <h2 className="text-xl font-bold mb-4 flex items-center text-white">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2 text-info" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
        {title}
      </h2>
      <OrdersByUser />
    </div>
  );
}
