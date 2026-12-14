import { deleteAsync } from "del"
import gulp from "gulp"
import htmlmin from "gulp-htmlmin"
import uglify from "gulp-uglify"
import cleanCSS from "gulp-clean-css"
import rename from 'gulp-rename';

gulp.task("styles", function () {
  return (
    gulp
      .src("./css/*.css")
      // Auto-prefix css styles for cross browser compatibility
      // .pipe(autoprefixer({ browsers: AUTOPREFIXER_BROWSERS }))
      // Minify the file
      .pipe(cleanCSS({ level: 2 }))
      .pipe(rename('index.css'))
      // Output
      .pipe(gulp.dest("./dist/assets"))
  )
})

gulp.task("scripts", function () {
  return (
    gulp
      .src("./js/**/*.js")
      // Minify the file
      .pipe(
        uglify({
          output: {
            semicolons: false,
            comments: false,
            quote_style: 1,
          },
        })
      )
      .pipe(rename('index.js'))
      // Output
      .pipe(gulp.dest("./dist/assets"))
  )
})

gulp.task("pages", function () {
  return gulp
    .src(["*.html"])
    .pipe(
      htmlmin({
        collapseWhitespace: true,
        removeComments: true,
        quoteCharacter: "''",
      })
    )
    .pipe(gulp.dest("./dist"))
})

gulp.task("clean", () => deleteAsync(["dist"]))

gulp.task("default", gulp.series("clean", "pages", "scripts", "styles"))
