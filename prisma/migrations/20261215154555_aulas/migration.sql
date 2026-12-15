-- CreateTable
CREATE TABLE "Lesson" (
    "topicId" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "menuLabel" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "bodyMd" TEXT NOT NULL,
    "quiz" JSONB NOT NULL,

    CONSTRAINT "Lesson_pkey" PRIMARY KEY ("topicId")
);

-- CreateIndex
CREATE INDEX "Lesson_slug_idx" ON "Lesson"("slug");

-- AddForeignKey
ALTER TABLE "Lesson" ADD CONSTRAINT "Lesson_topicId_fkey" FOREIGN KEY ("topicId") REFERENCES "Topic"("id") ON DELETE CASCADE ON UPDATE CASCADE;
