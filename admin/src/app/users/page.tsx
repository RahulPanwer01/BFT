const users = [
  { name: "Ava Morgan", company: "Luna Boutique", role: "Buyer" },
  { name: "Sara Khan", company: "Noor Modest Studio", role: "Buyer" },
  { name: "Daniel Reyes", company: "Butterfly Fashion Trading", role: "Admin" }
];

export default function UsersAdminPage() {
  return (
    <div className="space-y-6">
      <h2 className="text-4xl font-black uppercase">Users</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {users.map((user) => (
          <div key={`${user.name}-${user.role}`} className="rounded-[2rem] bg-white p-6 shadow-lg">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-amber-600">{user.role}</p>
            <h3 className="mt-2 text-2xl font-black uppercase">{user.name}</h3>
            <p className="mt-2 text-sm text-slate-600">{user.company}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
