const ExportButton = () => {
  const handleExport = () => {
    window.location.href = "http://localhost:5000/api/export";
  };

  return <button onClick={handleExport}>Export Notes</button>;
};

export default ExportButton;