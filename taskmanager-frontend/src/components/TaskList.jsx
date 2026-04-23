function TaskList({ tasks, onSelectTask }) {

  const getStatusStyle = (status) => {
    switch (status) {
      case "COMPLETED":
        return "bg-green-100 text-green-700";
      case "IN_PROGRESS":
        return "bg-yellow-100 text-yellow-700";
      case "PENDING":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="overflow-x-auto">

      <table className="w-full border border-gray-200 rounded-xl overflow-hidden">

        <thead className="bg-blue-600 text-white">
          <tr>
            <th className="p-4 text-left text-sm font-semibold">Title</th>
            <th className="p-4 text-left text-sm font-semibold">Description</th>
            <th className="p-4 text-left text-sm font-semibold">Status</th>
          </tr>
        </thead>

        <tbody className="bg-white">

          {tasks.map((task) => (
            <tr
              key={task.id}
              className="border-b hover:bg-gray-50 cursor-pointer transition duration-200"
              onClick={() => onSelectTask(task.id)}
            >
              <td className="p-4 font-medium text-gray-800">
                {task.title}
              </td>

              <td className="p-4 text-gray-600">
                {task.description}
              </td>

              <td className="p-4">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusStyle(task.status)}`}
                >
                  {task.status}
                </span>
              </td>

            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
}

export default TaskList;