const GenericPage = ({ title }) => {
  return (
    <div style={{ padding: '2rem', color: 'var(--text-primary)' }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>{title}</h1>
      <p style={{ color: 'var(--text-secondary)' }}>This is the {title} page content coming soon.</p>
    </div>
  );
};

export default GenericPage;
