const Email = () => {
  const { email } = useParams();

  return (
    <div>
      <h1>Email: {email}</h1>
      <a href={`mailto:${email}`}>Send Email</a>
    </div>
  );
};