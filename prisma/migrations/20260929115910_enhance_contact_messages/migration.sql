-- AlterTable
ALTER TABLE "ContactMessage" ADD COLUMN     "assignedDepartment" TEXT,
ADD COLUMN     "assignedTo" INTEGER,
ADD COLUMN     "organizationName" TEXT,
ADD COLUMN     "organizationType" TEXT,
ADD COLUMN     "phone" TEXT,
ADD COLUMN     "preferredResponseMethod" TEXT,
ADD COLUMN     "priority" TEXT NOT NULL DEFAULT 'MEDIUM',
ADD COLUMN     "requestType" TEXT NOT NULL DEFAULT 'GENERAL_INQUIRY',
ADD COLUMN     "respondedAt" TIMESTAMP(3),
ADD COLUMN     "responseMessage" TEXT,
ADD COLUMN     "service" TEXT;

-- CreateIndex
CREATE INDEX "ContactMessage_status_idx" ON "ContactMessage"("status");

-- CreateIndex
CREATE INDEX "ContactMessage_requestType_idx" ON "ContactMessage"("requestType");

-- CreateIndex
CREATE INDEX "ContactMessage_priority_idx" ON "ContactMessage"("priority");

-- CreateIndex
CREATE INDEX "ContactMessage_createdAt_idx" ON "ContactMessage"("createdAt");

-- CreateIndex
CREATE INDEX "ContactMessage_email_idx" ON "ContactMessage"("email");
