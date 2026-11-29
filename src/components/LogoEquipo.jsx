function LogoEquipo({ equipo }) {
  return (
    <img
      src={
        equipo.dark_mode_image_url != null
          ? equipo.dark_mode_image_url
          : equipo.image_url
      }
      alt={equipo.name}
      style={{ width: "25px", height: "25px", objectFit: "contain" }}
    />
  );
}

export default LogoEquipo;
