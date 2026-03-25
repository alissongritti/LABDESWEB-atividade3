import { useBooks } from "../context/BooksContext";
import {
  Box,
  Card,
  CardContent,
  Chip,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Typography,
} from "@mui/material";
import { useState } from "react";

export default function CourseFilter() {
  const { books } = useBooks();
  const [selectedCourse, setSelectedCourse] = useState("");
  const [selectedSemester, setSelectedSemester] = useState("");

  const courses = [...new Set(books.map((book) => book.course))].sort();
  const semesters = [...new Set(books.map((book) => book.semester))]
    .filter(Boolean)
    .sort((a, b) => Number(a) - Number(b));

  const filteredBooks = books.filter((book) => {
    const matchesCourse =
      selectedCourse === "" || book.course === selectedCourse;
    const matchesSemester =
      selectedSemester === "" || String(book.semester) === selectedSemester;
    return matchesCourse && matchesSemester;
  });

  const handleClearFilters = () => {
    setSelectedCourse("");
    setSelectedSemester("");
  };

  const hasActiveFilters = selectedCourse !== "" || selectedSemester !== "";

  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        Filtrar por Disciplina e Semestre
      </Typography>

      <Box sx={{ display: "flex", gap: 2, mb: 3, flexWrap: "wrap", alignItems: "center" }}>
        <FormControl sx={{ minWidth: 220 }} size="small">
          <InputLabel>Disciplina</InputLabel>
          <Select
            value={selectedCourse}
            label="Disciplina"
            onChange={(e) => setSelectedCourse(e.target.value)}
          >
            <MenuItem value="">Todas</MenuItem>
            {courses.map((course) => (
              <MenuItem key={course} value={course}>
                {course}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl sx={{ minWidth: 160 }} size="small">
          <InputLabel>Semestre</InputLabel>
          <Select
            value={selectedSemester}
            label="Semestre"
            onChange={(e) => setSelectedSemester(e.target.value)}
          >
            <MenuItem value="">Todos</MenuItem>
            {semesters.map((semester) => (
              <MenuItem key={semester} value={String(semester)}>
                {semester}º Semestre
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {hasActiveFilters && (
          <Chip
            label="Limpar filtros"
            onClick={handleClearFilters}
            onDelete={handleClearFilters}
            color="default"
            size="small"
          />
        )}
      </Box>

      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        {filteredBooks.length}{" "}
        {filteredBooks.length === 1 ? "livro encontrado" : "livros encontrados"}
      </Typography>

      {filteredBooks.length === 0 ? (
        <Typography color="text.secondary">
          Nenhum livro encontrado para os filtros selecionados.
        </Typography>
      ) : (
        filteredBooks.map((book, idx) => (
          <Card key={idx} sx={{ marginBottom: 2 }}>
            <CardContent>
              <Typography variant="h6">{book.title}</Typography>
              <Typography variant="body2" color="text.secondary">
                {book.author} — {book.publisher} ({book.year})
              </Typography>
              <Box sx={{ display: "flex", gap: 1, mt: 1, flexWrap: "wrap" }}>
                <Chip label={book.course} size="small" color="primary" variant="outlined" />
                {book.semester && (
                  <Chip
                    label={`${book.semester}º Semestre`}
                    size="small"
                    color="secondary"
                    variant="outlined"
                  />
                )}
              </Box>
            </CardContent>
          </Card>
        ))
      )}
    </Box>
  );
}