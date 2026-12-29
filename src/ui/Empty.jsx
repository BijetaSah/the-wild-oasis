function Empty({ resourceName = "data", error }) {
  if (error) return <p>{error}</p>;
  return <p>No {resourceName} could be found.</p>;
}

export default Empty;
